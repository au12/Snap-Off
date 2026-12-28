"""First 3D parts of a car from its scan: the body and the wheels. Needs: pip install bpy   (Blender itself isn't needed)

A car's own script in car-src/KEY/ imports this, so that anyone can build the parts again:

    import sys; sys.path.insert(0, 'car-src/tools')
    import model as m
    scan = m.load('/tmp/car.glb')                                  # from scan.py fit
    m.body(scan, 'body', rear=-31, front=8.5, width=16.8, height=12.3, wheels=[(2.9, 0, 3.2), (2.9, -22.65, 3.2)])
                                                                   # app units: 1 = 10 cm. rear and front: where the car ends, forward from the front axle.
                                                                   # wheels: up, forward and radius of each wheel arch
    m.wheel('wheel_front', x=7.2, y=2.9, z=0, radius=2.95, width=2.05)      # the left one. Its right twin is made too
    m.wheel('wheel_rear', x=7.2, y=2.9, z=-22.65, radius=2.95, width=2.05)
    m.picture('/tmp/model.png'); m.picture('/tmp/scan.png', scan)  # the same view of both, to compare
    m.export('/tmp/base.glb')                                      # everything but the scan

Then: node scripts/put-model.mjs KEY base /tmp/base.glb
Here x is to the car's left, y up and z forward, as in the app. Blender itself has z up and y to the rear: at() turns one into the other."""
import math

import bpy  # first: it brings the two below
import bmesh
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

bpy.ops.wm.read_factory_settings(use_empty=True)
at = lambda x, y, z: Vector((x, -z, y))


def load(path):
    """The scan as one object, for reference only."""
    bpy.ops.import_scene.gltf(filepath=path)
    parts = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    with bpy.context.temp_override(active_object=parts[0], selected_objects=parts, selected_editable_objects=parts):
        bpy.ops.object.join()
    parts[0].name = 'scan'
    return parts[0]


def material(name, color, metal=0, rough=.5):
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    s = m.node_tree.nodes['Principled BSDF'].inputs
    s['Base Color'].default_value, s['Metallic'].default_value, s['Roughness'].default_value = (*color, 1), metal, rough
    return m


def add(name, verts, faces, mat, smooth=True):
    """A new object with its own name, which parts.js uses in `nodes`."""
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    b = bmesh.new()
    b.from_mesh(me)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=.001)
    bmesh.ops.recalc_face_normals(b, faces=b.faces)
    b.to_mesh(me)
    b.free()
    me.polygons.foreach_set('use_smooth', [smooth] * len(me.polygons))
    me.materials.append(mat)
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    return o


def body(scan, name, rear, front, width, height, wheels=(), low=1.6, middle=5.5, color=(.35, .37, .4), lengths=160, around=60):
    """The outer skin as one smooth, symmetric surface: slices along the car, each felt from outside toward a line at height `middle`.
    `width` is without mirrors, `low` is the height of the sills: what the scan shows beyond them, such as the street, is left out. Mirrors, glass and gaps between panels come later, as parts of their own."""
    M = scan.matrix_world
    tree = BVHTree.FromPolygons([M @ v.co for v in scan.data.vertices], [p.vertices for p in scan.data.polygons])
    zs = np.linspace(rear + .15, front - .15, lengths)
    turn = np.linspace(-math.atan2(middle - low, width / 2), math.pi / 2, around)             # from the sill up to the middle of the roof
    R = np.full((lengths, around), np.nan)
    for i, z in enumerate(zs):
        for j, t in enumerate(turn):
            reach, hits = min((width / 2 + .2) / max(math.cos(t), 1e-6), (height + .2 - middle) / max(math.sin(t), 1e-6)), []
            for side in (1, -1):                                                      # both sides, so that a hole in one doesn't matter
                d = Vector((side * math.cos(t), 0, math.sin(t)))
                hit = tree.ray_cast(at(0, middle, z) + d * reach, -d, reach - .5)
                if hit[0]:
                    hits.append(reach - hit[3])
            if hits:
                R[i, j] = min(hits)                                                   # the smaller one: a mirror or a person sticks out, the skin doesn't
    if np.isnan(R).mean() > .5:
        raise SystemExit('STOPPED: more than half of the skin is missing in the scan. Are rear and front right?')
    line = np.arange(lengths)
    for j in range(around):                                                           # holes are filled along the car
        ok = ~np.isnan(R[:, j])
        R[:, j] = np.interp(line, line[ok], R[ok, j]) if ok.any() else R[:, j - 1]
    pad = np.pad(R, 2, 'edge')
    R = np.median(np.stack([pad[2 + a:2 + a + lengths, 2 + b:2 + b + around] for a in range(-2, 3) for b in range(-2, 3)]), 0)
    half = [[(R[i, j] * math.cos(t), middle + R[i, j] * math.sin(t), z) for j, t in enumerate(turn)] for i, z in enumerate(zs)]
    arch = lambda y, z: any((y - a) ** 2 + (z - b) ** 2 < r * r for a, b, r in wheels)
    half = [[(min(x, width / 2 - 2.6) if arch(y, z) else x, y, z) for x, y, z in h] for h in half]      # wheel arches go in, to make room for the wheels
    rings = [h + [(-x, y, z) for x, y, z in h[-2::-1]] for h in half]
    n = len(rings[0])
    faces = [(i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j) for i in range(lengths - 1) for j in range(n - 1)]
    o = add(name, [at(*p) for r in rings for p in r], faces + [tuple(range(n)), tuple(range((lengths - 1) * n, lengths * n))], material('paint', color, .3, .35))
    o.data.materials.append(material('dark', (.02, .02, .02), 0, .9))
    for f in o.data.polygons:
        spots = [o.data.vertices[v].co for v in f.vertices]
        if any(arch(p.z, -p.y) and abs(p.x) > width / 4 for p in spots) or f.normal.z < -.9:
            f.material_index = 1
    return o


def wheel(name, x, y, z, radius, width, rim=.68):
    """Tire and rim of the left side with the middle of the outside at x, y, z, and the right one as NAME_r."""
    out = []
    for side, end in ((1, ''), (-1, '_r')):
        w, r = width, radius
        for part, shape, mat in (('', [(r * rim, 0), (r * .95, 0), (r, -.12 * w), (r, -.88 * w), (r * .95, -w), (r * rim, -w)], material('tire', (.02, .02, .02), 0, .9)),
                                 ('_rim', [(0, -.18 * w), (r * .2, -.12 * w), (r * rim * .9, -.2 * w), (r * rim, 0), (r * rim, -w), (0, -.6 * w)], material('rim', (.55, .56, .58), .8, .35))):
            k, n = 40, len(shape)
            verts = [at(side * (x + u), y + q * math.sin(2 * math.pi * i / k), z + q * math.cos(2 * math.pi * i / k)) for i in range(k) for q, u in shape]
            faces = [(i * n + j, i * n + (j + 1) % n, (i + 1) % k * n + (j + 1) % n, (i + 1) % k * n + j) for i in range(k) for j in range(n)]
            out.append(add(name + part + end, verts, faces, mat, False))
    return out


def picture(path, only=None, eye=(22, 14, 22), look=(0, 4, -11), size=(1200, 750)):
    """What the parts look like from `eye`, or only the given object, such as the scan."""
    s = bpy.context.scene
    for o in s.objects:
        o.hide_render = o.type == 'MESH' and (o != only if only else o.name == 'scan')
    cam = bpy.data.objects.new('eye', bpy.data.cameras.new('eye'))
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy, sun.rotation_euler = 3, (.7, .3, .5)
    s.collection.objects.link(cam)
    s.collection.objects.link(sun)
    cam.location, cam.data.lens = at(*eye), 40
    cam.rotation_euler = (at(*look) - at(*eye)).to_track_quat('-Z', 'Y').to_euler()
    s.camera, s.world = cam, s.world or bpy.data.worlds.new('sky')
    s.world.use_nodes = True
    s.world.node_tree.nodes['Background'].inputs[0].default_value = (.7, .75, .8, 1)
    s.render.engine, s.cycles.samples, s.cycles.device = 'CYCLES', 16, 'CPU'
    s.render.resolution_x, s.render.resolution_y, s.render.filepath = *size, path
    bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(cam)
    bpy.data.objects.remove(sun)


def export(path):
    for o in bpy.context.scene.objects:
        o.select_set(o.type == 'MESH' and o.name != 'scan')
    bpy.ops.export_scene.gltf(filepath=path, use_selection=True, export_yup=True, export_apply=True)
