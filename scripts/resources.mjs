// The library of repair sources in resources/. How it works: resources/README.md
//   node scripts/resources.mjs check             ids, sources, states, units, build dates and options, and which documents are in git
//   node scripts/resources.mjs fetch [FOLDER]    downloads the documents that git doesn't hold to local/ and compares each with the one we used
//   node scripts/resources.mjs pages             writes JOBS.md and LOOK-UP.md for every car
import fs from 'fs'; import path from 'path'; import { createHash } from 'crypto'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), LIB = path.join(ROOT, 'resources');
const TIERS = { A: 'maker of the car', B: 'maker of the part, or a licensed manual', C: 'professional guide', D: 'owner or forum' };
const ACCESS = ['open', 'link', 'library', 'buy', 'subscribe'], READ = ['yes', 'part', 'no'], VALUE = ['confirmed', 'matched', 'unverified', 'conflict'], JOB = ['ready', 'draft', 'to read', 'needs source'];
const json = f => JSON.parse(fs.readFileSync(f, 'utf8')), rel = f => path.relative(ROOT, f), sha = f => createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => ['files', 'local'].includes(e.name) ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const all = walk(LIB), named = n => all.filter(f => path.basename(f) === n);
const cars = named('vehicle.json').map(f => ({ ...json(f), dir: path.dirname(f) })), sources = named('sources.json').flatMap(f => json(f).map(s => ({ ...s, dir: path.dirname(f) }))), byId = new Map(sources.map(s => [s.id, s]));
const place = s => path.join(s.dir, s.repost ? 'files' : 'local', s.file);

function check() {
  let bad = 0; const no = (...a) => { bad++; console.log('WRONG', ...a); }, ids = new Set(), files = new Map();
  for (const s of sources) {
    const at = `${rel(s.dir)}: ${s.id}`;
    if (ids.has(s.id)) no(at, 'this id is used twice'); ids.add(s.id);
    for (const k of ['id', 'title', 'maker', 'url', 'covers']) if (!s[k]) no(at, `has no ${k}`);
    if (!TIERS[s.tier]) no(at, `tier "${s.tier}"`); if (!ACCESS.includes(s.access)) no(at, `access "${s.access}"`);
    for (const id of Array.isArray(s.fits) ? s.fits : ['nothing: fits takes a list']) {
      const c = cars.find(x => x.id === id), [from, to] = s.built || []; if (!c) { no(at, `fits ${id}, which is no car here`); continue; }
      if ((from && c.built < from) || (to && c.built > to)) no(at, `is for cars built ${from || 'at any time'} to ${to || 'now'}. ${id} was built ${c.built}`);
      for (const o of s.with || []) if (!c.options[o]) no(at, `is for cars with option ${o}, which ${id} doesn't have`);
      for (const o of s.without || []) if (c.options[o]) no(at, `is for cars without option ${o}, which ${id} has`);
    }
    if (!READ.includes(s.read)) no(at, `read "${s.read}": say yes, part or no`);
    if (s.newer && !byId.has(s.newer)) no(at, `newer: ${s.newer} does not exist`);
    if (s.access !== 'open') continue;
    if (!s.file || !/^[0-9a-f]{64}$/.test(s.sha256 || '')) no(at, 'an open document needs file and sha256');
    if (files.has(s.sha256)) no(at, `is the same document as ${files.get(s.sha256)}`); files.set(s.sha256, s.id);
    if (s.repost && !s.url.startsWith('https://static.nhtsa.gov/')) no(at, 'only what NHTSA publishes goes into git');
    if (s.repost && (!fs.existsSync(place(s)) || sha(place(s)) !== s.sha256)) no(at, `${rel(place(s))} is missing or is another document`);
  }
  for (const f of named('values.json')) for (const v of json(f)) {
    const at = `${rel(f)}: ${v.what}`, from = v.sources.map(id => byId.get(id) || no(at, `source ${id} does not exist`)).filter(Boolean);
    if (!VALUE.includes(v.state)) no(at, `state "${v.state}"`);
    if (v.state === 'confirmed' && !from.some(s => 'AB'.includes(s.tier) && s.fits.length)) no(at, 'confirmed takes a tier A or B source that names a car here');
    if (v.state === 'matched' && from.length < 2) no(at, 'matched takes two sources');
    for (const s of from) if (s.read === 'no') no(at, `comes from ${s.id}, which nobody has read`);
    if (v.kind === 'torque' && !(/(ft|in)-lb/.test(v.value) && /N·m/.test(v.value))) no(at, 'a torque has both units');
    if (!v.where) no(at, 'say where in the source it is');
  }
  for (const c of cars) for (const u of c.uses) if (!fs.existsSync(path.join(LIB, u, 'sources.json'))) no(rel(c.dir), `uses ${u}, which is not there`);
  for (const c of cars) for (const j of json(path.join(c.dir, 'jobs.json'))) {
    const at = `${rel(c.dir)}: ${j.job}`;
    if (!JOB.includes(j.state)) no(at, `state "${j.state}"`); if (j.state !== 'ready' && !j.missing) no(at, 'say what is missing');
    const from = j.sources.map(id => byId.get(id) || no(at, `source ${id} does not exist`)).filter(Boolean);
    if (j.state === 'ready' && !from.some(s => 'AB'.includes(s.tier) && s.fits.includes(c.id) && s.read === 'yes')) no(at, 'ready takes a tier A or B source that fits this car and has been read');
    if (j.state === 'draft' && !from.some(s => s.read === 'yes')) no(at, 'draft takes a source that has been read');
    for (const [n] of j.ista || []) if (!/^\d\d \d\d \d{3}$/.test(n)) no(at, `ISTA number ${n}`);
  }
  const may = new Set(sources.filter(s => s.repost).map(s => rel(place(s))));
  for (const f of execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '--', 'resources'], { cwd: ROOT, encoding: 'utf8' }).split('\n')) if (/\/(files|local)\/|\.pdf$/i.test(f) && !may.has(f)) no(`${f}: only documents marked "repost" in sources.json go into git`);
  console.log(bad ? `${bad} wrong` : `all right: ${sources.length} sources, ${files.size} documents, ${may.size} of them in git`); process.exitCode = bad ? 1 : 0;
}

function fetchAll(only) {
  let bad = 0, n = 0;
  for (const s of sources.filter(s => s.access === 'open' && (!only || (path.resolve(s.dir) + path.sep).startsWith(path.resolve(only) + path.sep)))) {
    const to = place(s), part = to + '.part'; fs.mkdirSync(path.dirname(to), { recursive: true });
    if (fs.existsSync(to) && sha(to) === s.sha256) { n++; continue; }
    try { execFileSync('curl', ['-fsSL', '--compressed', '--retry', '2', '-m', '180', '-o', part, '--', s.url], { stdio: ['ignore', 'ignore', 'pipe'] }); }
    catch (e) { bad++; fs.rmSync(part, { force: true }); console.log('FAILED ', s.id, String(e.stderr).trim().split('\n').pop()); continue; }
    if (sha(part) !== s.sha256) { bad++; fs.renameSync(part, to + '.changed'); console.log('CHANGED', s.id, `is not the document we used. Read ${rel(to)}.changed before you use it`); continue; }
    fs.renameSync(part, to); n++;
  }
  console.log(`${n} documents in place${bad ? `, ${bad} with a problem` : ''}`); process.exitCode = bad ? 1 : 0;
}

function pages() {
  for (const car of cars) {
    const dir = car.dir, J = json(path.join(dir, 'jobs.json')), groups = [...new Set(J.map(j => j.group))], readme = path.relative(dir, path.join(LIB, 'README.md'));
    const link = id => { const s = byId.get(id); return `[${s.short || s.title}](${s.url})${s.read === 'yes' ? '' : s.read === 'part' ? ' (read in part)' : s.signUp ? ' (not read, sign-up)' : ' (not read)'}`; };
    const row = (...c) => `| ${c.map(x => String(x ?? '').replace(/\|/g, '/')).join(' | ')} |\n`, head = (...c) => row(...c) + row(...c.map(() => '---'));
    let t = `# Repair jobs: ${car.name}\n\nWritten by \`node scripts/resources.mjs pages\` from \`jobs.json\`. Change it there.\n\n${JOB.map(s => `**${J.filter(j => j.state === s).length} ${s}**`).join(', ')}. What the states mean: [README](${readme}#jobs).\n\n## The car\n\nBuilt ${car.built.split('-').reverse().join('/')}. ${car.engine}, ${car.transmission}, ${car.drive}.\n\n${head('Option', 'What it means for a repair')}${Object.entries(car.options).sort().map(([o, what]) => row(o, what)).join('')}${car.fitted.map(f => row('added', f)).join('')}`;
    for (const g of groups) t += `\n## ${g}\n\n${head('Job', 'State', 'Built from', 'Parts diagrams', 'Still missing')}${J.filter(j => j.group === g).map(j => row(j.job, j.state, j.sources.map(link).join('<br>'), (j.diagrams || []).map(m => `[${m}](${car.partsCatalog}&mg=${m})`).join(', '), j.missing)).join('')}`;
    fs.writeFileSync(path.join(dir, 'JOBS.md'), t);

    // What to look up, for whoever has the Bentley manual, a library database or ISTA in front of them
    t = `# What to look up: ${car.name}\n\nWritten by \`node scripts/resources.mjs pages\` from \`jobs.json\` and \`values.json\`. Change it there.\n\nFor when the Bentley manual, a library's repair database or BMW ISTA is at hand. Bentley numbers are its chapters. BMW numbers are BMW's own, taken from its bulletins and installation instructions: search for them in ISTA, or give them to a BMW parts or service counter. Note facts in your own words (torques, angles, fluids, order of work, single-use bolts) and put them in \`values.json\` with their source.\n`;
    for (const g of groups) {
      const L = J.filter(j => j.group === g && j.missing); if (!L.length) continue;
      t += `\n## ${g}\n\n`;
      for (const j of L) t += `- [ ] **${j.job}**: ${j.missing}\n${j.bentley ? `  - Bentley: ${j.bentley}\n` : ''}${(j.ista || []).map(([n, what]) => `  - BMW ${n}: ${what}\n`).join('')}${(j.istaSearch || []).map(s => `  - BMW: no number yet, search for "${s}"\n`).join('')}`;
    }
    const V = [...car.uses.map(u => path.join(LIB, u)), dir].map(d => path.join(d, 'values.json')).filter(fs.existsSync).flatMap(json)
      .map(v => v.state === 'confirmed' && !v.sources.some(id => byId.get(id).fits.includes(car.id)) ? { ...v, state: 'unverified' } : v).filter(v => v.state !== 'confirmed');   // confirmed for another car isn't for this one
    t += `\n## Values to confirm\n\nEach has a source, but none good enough to put in a guide without "Check on car".\n\n${head('What', 'So far', 'State', 'From')}${V.sort((a, b) => VALUE.indexOf(b.state) - VALUE.indexOf(a.state) || a.kind.localeCompare(b.kind)).map(v => row(v.what, v.value, v.state, v.sources.map(id => byId.get(id).short).join(', '))).join('')}`;
    t += `\n## Only in BMW's own system\n\nAttachments that the public bulletins leave out:\n\n${car.missingAttachments.map(a => `- [ ] ${a}\n`).join('')}\nTraining manuals:\n\n${car.trainingManuals.map(a => `- [ ] ${a}\n`).join('')}`;
    fs.writeFileSync(path.join(dir, 'LOOK-UP.md'), t);
    console.log('wrote', rel(path.join(dir, 'JOBS.md')), 'and LOOK-UP.md');
  }
}

const [cmd, arg] = process.argv.slice(2), run = { check, fetch: () => fetchAll(arg), pages }[cmd];
if (run) run(); else { console.log('node scripts/resources.mjs check | fetch [FOLDER] | pages'); process.exitCode = 1; }
