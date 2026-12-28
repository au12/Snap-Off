# What to look up: 2016 BMW 435i xDrive Gran Coupe

Written by `node scripts/resources.mjs pages` from `jobs.json` and `values.json`. Change it there.

For when the Bentley manual, a library's repair database or BMW ISTA is at hand. Bentley numbers are its chapters. BMW numbers are BMW's own, taken from its bulletins and installation instructions: search for them in ISTA, or give them to a BMW parts or service counter. Note facts in your own words (torques, angles, fluids, order of work, single-use bolts) and put them in `values.json` with their source.

## First: used by many jobs

- [ ] **Lift points and jack stands**: Where jack stands go. BMW’s manual shows the four points for the jack and says nothing about stands
  - Bentley: 010, 020
  - BMW: no number yet, search for "lifting the car, jacking points"
- [ ] **Underbody panels**: Screw positions
  - BMW 51 47 490: Removing and installing/replacing underbody protection
  - BMW 51 47 491: Removing and installing/replacing rear underbody protection
- [ ] **Wheels off and on**: Wheel bolt torque: sources give 115, 120 and 140 N·m
  - BMW 36 10 300: Front and rear wheel
- [ ] **Battery**: Clamp and bracket torques. Order: negative off first, on last
  - Bentley: 121
  - BMW 61 21 010: Remove and install or replace battery

## Oil and fluids

- [ ] **Engine oil and filter**: A guide with the steps, read in full. BMW already gives the amount and both torques
  - Bentley: 020
  - BMW: no number yet, search for "engine oil change, N55"
- [ ] **Transmission oil**: Pan bolt torque and order, lift points
  - Bentley: 020
  - BMW: no number yet, search for "8HP oil change, oil pan bolts"
- [ ] **Transfer case oil**: BMW’s steps are for a newer transfer case. Oil and amount for this one, and the reset
  - Bentley: 020
  - BMW 27 00 270: Oil change in transfer box
  - BMW 22 32 050: Replacing the cross member for the transmission bearing
- [ ] **Front differential oil**: Oil and amount for this car
  - Bentley: 020
  - BMW: no number yet, search for "oil change, front axle differential"
- [ ] **Rear differential oil**: Oil and amount for this car
  - Bentley: 020
  - BMW: no number yet, search for "oil change, rear axle differential"
- [ ] **Brake fluid**: Steps and bleeding order
  - Bentley: 340
  - BMW 34 00 050: Bleeding the brake system

## Engine

- [ ] **Valve cover**: The torques are from parts sellers: look them up. Screw order
  - Bentley: 113
  - BMW 11 12 000: Removing and installing or sealing cylinder head cover
- [ ] **Oil filter housing gasket**: Two sellers agree on every torque. Confirm them, and the manifold steps for this body
  - Bentley: 119
  - BMW 11 61 551: Intake manifold
  - BMW: no number yet, search for "oil filter housing, N55"
- [ ] **Oil pan gasket**: The torques are from parts sellers: look them up
  - Bentley: 119
  - BMW: no number yet, search for "oil pan, N55 with xDrive"
- [ ] **Spark plugs and coils**: Plug and coil torques for this car
  - Bentley: 120
  - BMW: no number yet, search for "spark plugs, N55"
- [ ] **Charge pipes and intercooler**: Whether xDrive changes the way out. Torques
  - Bentley: 130
  - BMW: no number yet, search for "charge air line, N55"
- [ ] **Turbocharger**: The xDrive way, with the manifold off
  - Bentley: 130
  - BMW 11 65 020: Removing and installing/replacing exhaust turbocharger
  - BMW 11 42 198: Exhaust turbocharger oil supply line
- [ ] **Drive belt and tensioner**: The torques are from parts sellers: look them up
  - Bentley: 020
  - BMW 11 28 010: Removing and installing/replacing alternator drive belt
  - BMW 17 11 035: Fan cowl with electric fan
- [ ] **Injectors**: Steps and torques. BMW’s bulletin only says which injector fits
  - Bentley: 130
  - BMW: no number yet, search for "fuel injector, N55"
- [ ] **High pressure fuel pump**: Steps and torques
  - Bentley: 130
  - BMW 13 51 004: High pressure fuel pump
- [ ] **VANOS units**: Steps and bolts for the 2016 N55
  - Bentley: 117
  - BMW 11 36 046: Intake and exhaust camshaft adjusters

## Cooling

- [ ] **Thermostat**: Torques
  - Bentley: 170
  - BMW 11 53 500: Replacing coolant thermostat
- [ ] **Water pump**: How it comes out with xDrive, and torques
  - Bentley: 170
  - BMW: no number yet, search for "electric coolant pump, N55 with xDrive"
- [ ] **Radiator**: Steps and torques, and whether the car has the second coolant radiator
  - Bentley: 170
  - BMW 17 11 035: Fan cowl with electric fan

## Drivetrain

- [ ] **Transmission cooler line leak**: Steps and torques. BMW’s bulletin only says to replace lines and O-rings together
  - BMW: no number yet, search for "transmission oil cooler lines"
- [ ] **Front axle shafts**: Confirm the torques. Sources disagree on the ball joint nut
  - Bentley: 310
  - BMW: no number yet, search for "output shaft, front, xDrive"
- [ ] **Front differential**: Every torque is from one seller: look them up
  - BMW 31 50 001: Removing and installing/replacing front axle gearbox
- [ ] **Driveshaft**: Steps and torques. BMW’s bulletin has the part numbers for the F36 with N55
  - Bentley: 260
  - BMW 26 11 000: Removing and installing propeller shaft completely
- [ ] **Rear output shafts**: Steps and torques
  - BMW 33 21 000: Removing and installing/replacing left or right output shaft
- [ ] **Transfer case**: Steps and torques
  - BMW 27 10 010: Removing and installing transfer box

## Suspension and steering

- [ ] **Front control arms and tension struts**: Sources disagree on the ball joint nuts
  - Bentley: 310
  - BMW: no number yet, search for "wishbone and tension strut, front, xDrive"
- [ ] **Tie rods**: Sources disagree on the nut. BMW’s bulletin is for cars without variable sport steering
  - Bentley: 320
  - BMW 32 21 251: Replacing left and right tie rods
- [ ] **Front wheel bearings**: Read the FCP guide in full, then confirm its torques
  - Bentley: 310
  - BMW: no number yet, search for "wheel bearing, front"
- [ ] **Struts, springs and shocks**: Read the FCP guide in full, then confirm its torques. The adaptive dampers have a cable each
  - Bentley: 310, 330
  - BMW: no number yet, search for "spring strut, front"
  - BMW: no number yet, search for "shock absorber, rear"

## Brakes

- [ ] **Front pads and discs**: BMW’s torques for the caliper and wheel bolts
  - Bentley: 340
  - BMW 34 11 000: Brake pads, front
  - BMW 34 11 220: Both front brake discs
  - BMW 34 35 001: Pad wear sensor, front
- [ ] **Rear pads and discs**: BMW’s torques for the caliper and wheel bolts, and how to set the parking brake shoes
  - Bentley: 340
  - BMW 34 21 200: Brake pads, rear
  - BMW 34 21 320: Brake disc, rear
  - BMW 34 35 003: Pad wear sensor, rear
  - BMW 34 41 220: Parking brake pads
- [ ] **Wheel speed sensor**: Steps and bolt torque. BMW’s bulletin only says how to find the bad sensor
  - Bentley: 340
  - BMW 34 52 525: Replacing one front pulse sensor
  - BMW 34 52 535: Replacing a rear pulse sensor

## Body, doors and lights

- [ ] **Front bumper**: Steps for the F36 bumper with the M aerodynamics package. BMW’s F30 instructions show the same kind, with its sensors and cameras
  - BMW 51 11 156: Removing and installing front bumper panel
- [ ] **Front door trim**: The F36 door’s own clips
  - BMW 51 41 000: Removing and installing left or right front door trim panel
- [ ] **Door that doesn’t open from outside**: How the door handle support comes out. BMW’s pictures are from its bulletin for cars built in October 2015
  - BMW 51 21 125: Outside door handle support with lock barrel, front
  - BMW 51 21 126: Outside door handle support, rear
- [ ] **Headlight**: How the headlight comes out. BMW’s manual leaves the xenon parts to a shop, because of their high voltage
  - BMW 63 12 140: Removing and installing (replacing) left headlight

## Electrical and A/C

- [ ] **Wiring diagrams and connector views**: Only in ISTA and Bentley
  - Bentley: ELE, ECL
  - BMW: no number yet, search for "wiring diagrams by system"
- [ ] **Many warnings at once: K-CAN wiring**: How the trim comes off at each place. Some of it has airbags behind it
- [ ] **Wipers or steering wheel buttons act up**: Steering wheel off and on
  - Bentley: 612
  - BMW 61 31 008: Steering column switch cluster
- [ ] **A/C airflow drops: evaporator sensor**: Glove box and A/C panel off. For cars from October 2013 on, BMW first changes a setting with its own software
  - BMW 51 16 366: Right glove box with housing
  - BMW 61 31 321: Radio and A/C control panel

## Values to confirm

Each has a source, but none good enough to put in a guide without "Check on car".

| What | So far | State | From |
| --- | --- | --- | --- |
| Ball joint nuts of the front control arm and tension strut | 129 ft-lb (175 N·m), or 74 ft-lb (100 N·m) then 90° | conflict | FCP front control arms, FCP front axle shafts, 034 front subframe guide |
| Tie rod end nut | 129 ft-lb (175 N·m), with or without 90° | conflict | IA Euro front differential, 034 front subframe guide, F30Post tension strut |
| Wheel bolts | 103 ft-lb (140 N·m), or 85–89 ft-lb (115–120 N·m) | conflict | IA Euro front differential, FCP M Sport front brakes, Department Six torque list |
| Front brake discs, M Sport brakes, 370 × 30 mm | 34 10 6 797 606 | unverified | RealOEM 4B33 |
| Rear brake discs, M Sport brakes, 345 × 24 mm | 34 20 6 894 382 | unverified | RealOEM 4B33 |
| Front caliper bolts, M12 × 1.5 × 43, 4 | 34 10 6 864 424 | unverified | RealOEM 4B33 |
| Rear caliper bolts, M12 × 1.5 × 32, 4 | 34 20 6 850 536 | unverified | RealOEM 4B33 |
| Second coolant radiator, in the wheel housing | 17 11 7 628 057 | unverified | RealOEM 4B33 |
| Air filter | 13 71 7 602 643 | unverified | BMW F36 parts list |
| Drive belt | 11 28 7 628 661 | unverified | BMW F36 parts list |
| Oil filter | 11 42 7 566 327 | unverified | BMW F36 parts list |
| Spark plug | 12 12 0 037 582 | unverified | BMW F36 parts list |
| Cabin filter | 64 11 9 237 555 | unverified | BMW F36 parts list |
| Oil pan bolts M8x26 | 71 in-lb (8 N·m), then 90° | unverified | IA Euro oil pan gasket |
| Oil pan bolts M8x92 and M8x112 | 71 in-lb (8 N·m), then 180° | unverified | IA Euro oil pan gasket |
| Transmission to oil pan M8x50 | 14 ft-lb (19 N·m) | unverified | IA Euro oil pan gasket |
| Turbo flange nuts, 15 | 71 in-lb (8 N·m), then 115 in-lb (13 N·m) | unverified | IA Euro turbo and its lines |
| Turbo holder screws | 15 ft-lb (20 N·m) | unverified | IA Euro turbo and its lines |
| Turbo oil lines, each end | 71 in-lb (8 N·m) | unverified | IA Euro turbo and its lines |
| Downpipe clamp | 115 in-lb (13 N·m) | unverified | IA Euro turbo and its lines |
| Belt tensioner to engine | 28 ft-lb (38 N·m) | unverified | IA Euro drive belt |
| Belt idler pulleys | 44 ft-lb (60 N·m) | unverified | IA Euro drive belt |
| Water pump bolts, 3 | 85 in-lb (9.6 N·m), then 90° | unverified | F30 N55 water pump |
| Front differential to oil pan, 4 bolts M12 | 103 ft-lb (140 N·m) | unverified | IA Euro front differential |
| Front differential fill and drain plugs | 44 ft-lb (60 N·m) | unverified | IA Euro front differential |
| Front driveshaft screws M8 | 15 ft-lb (20 N·m), then 45° | unverified | IA Euro front differential |
| Transfer case fill plug | 44 ft-lb (60 N·m) | unverified | F30Post transfer case torques |
| Transfer case brace to body | 15 ft-lb (20 N·m) | unverified | F30Post transfer case torques |
| Transfer case to brace | 50 ft-lb (68 N·m) | unverified | F30Post transfer case torques |
| Front door trim screws, 2 | 23 in-lb (2.6 N·m) | unverified | SI B51 10 14 |
| Front brake caliper bolts | 81 ft-lb (110 N·m) | unverified | FCP M Sport front brakes, FCP front axle shafts |
| Rear brake caliper bolts, M Sport brakes | 37 ft-lb (50 N·m), then 90° | unverified | FCP M Sport rear brakes |
| Rear control arm to subframe | 122 ft-lb (165 N·m) | unverified | 034 rear subframe guide |
| Rear shock, lower bolt | 74 ft-lb (100 N·m), then 90° | unverified | 034 rear subframe guide |
| Transmission oil pan bolts, 13, T40 | 35 in-lb (4 N·m), then 45° | unverified | FCP 8HP oil change |
| Thermostat | 11 53 7 598 865 | matched | BMW F36 parts list, getBMWparts cooling |
| Water pump | 11 51 8 635 090 | matched | BMW F36 parts list, getBMWparts cooling |
| Front brake pads, M Sport brakes | 34 11 6 865 460, or 34 11 6 878 882 | matched | RealOEM 4B33, BimmerWorld brake sizes |
| Rear brake pads, M Sport brakes | 34 21 6 887 576 | matched | RealOEM 4B33, BimmerWorld brake sizes |
| Front pad wear sensor | 34 35 6 792 289 | matched | BMW F36 parts list, RealOEM 4B33 |
| Rear pad wear sensor | 34 35 6 792 292 | matched | BMW F36 parts list, RealOEM 4B33 |
| Valve cover screws | 75 in-lb (8.5 N·m) | matched | FCP valve cover, IA Euro valve cover |
| Oil filter housing to cylinder head | 16 ft-lb (22 N·m) | matched | FCP oil filter housing, IA Euro oil filter housing |
| Oil cooler to oil filter housing | 12 ft-lb (16 N·m) | matched | FCP oil filter housing, IA Euro oil filter housing |
| Intake manifold nuts | 11 ft-lb (15 N·m) | matched | FCP oil filter housing, IA Euro oil filter housing |
| Front axle shaft bolt | 155 ft-lb (210 N·m), then 90° | matched | FCP front axle shafts, IA Euro front differential, F30Post tension strut |
| Rear differential plug | 44 ft-lb (60 N·m) | matched | FCP rear differential oil, F30Post rear differential oil |
| Front control arm and tension strut, inner bolts | 74 ft-lb (100 N·m), then 90° | matched | FCP front control arms, IA Euro front differential, 034 front subframe guide |
| Front subframe to body | 89 ft-lb (120 N·m) | matched | 034 front subframe guide, IA Euro front differential |
| Steering shaft clamp bolt | 18 ft-lb (24 N·m) | matched | 034 front subframe guide, IA Euro front differential |

## Only in BMW's own system

Attachments that the public bulletins leave out:

- [ ] SI B27 04 15: transfer case fault-finding chart
- [ ] SI B11 14 15: oil filter housing instructions
- [ ] SI B51 23 15: door handle cable
- [ ] SI B51 24 15: exterior mirror
- [ ] SI B51 31 16: hood strut mount
- [ ] SI B41 03 16: door jamb
- [ ] SI B64 09 15: center vent whistle

Training manuals:

- [ ] ST916 N55 Engine
- [ ] ST1113 F30 Complete Vehicle
