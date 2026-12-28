# Repair jobs: 2016 BMW 435i xDrive Gran Coupe

Written by `node scripts/resources.mjs pages` from `jobs.json`. Change it there.

**9 ready**, **28 draft**, **7 to read**, **9 needs source**. What the states mean: [README](../../../../README.md#jobs).

## The car

Built 02/2016. N55B30M0, 3.0 L turbo, GA8HP45Z, ZF 8-speed automatic, xDrive.

| Option | What it means for a repair |
| --- | --- |
| 23N | 18-inch wheels, style 398: 225/45 R18 in front, 255/40 R18 behind |
| 2NH | M Sport brakes: 370 mm discs in front, 345 mm behind, fixed calipers. From July 2015 on, the parts catalog adds a second coolant radiator in the wheel housing |
| 2TB | Sport automatic transmission |
| 2VB | Tire pressure monitor |
| 2VF | Adaptive M suspension: struts and shocks with a cable each |
| 2VL | Variable sport steering: its own steering gear |
| 302 | Alarm system |
| 316 | Power tailgate |
| 322 | Comfort Access |
| 337 | M Sport package |
| 3AG | Rear view camera |
| 403 | Glass sunroof: reset it after the battery was off |
| 459 | Power front seats with memory |
| 481 | Sport seats |
| 494 | Heated front seats |
| 4NE | Heater in the crankcase vent line |
| 508 | Parking sensors, front and rear |
| 521 | Rain sensor |
| 522 | Xenon headlights: high voltage |
| 524 | Adaptive headlights |
| 534 | Automatic climate control |
| 544 | Cruise control with braking |
| 5DL | Surround View: cameras in the mirrors and the front bumper |
| 609 | Navigation Professional |
| 610 | Head-up display |
| 688 | Harman Kardon sound |
| 710 | M steering wheel |
| 715 | M aerodynamics package: its own bumpers and side skirts |
| 823 | Hot climate version |
| 840 | Raised top speed |
| 842 | Cold climate version |
| added | M Performance Power Kit: air box, engine cover, engine software. Factory intake steps and the air filter number may not fit |

## First: used by many jobs

| Job | State | Built from | Parts diagrams | Still missing |
| --- | --- | --- | --- | --- |
| Lift points and jack stands | draft | [BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79)<br>[F30Post jack points](https://f30.bimmerpost.com/forums/showthread/2013479/how-do-you-put-a-car-up-on-jack-stands) (read in part) |  | Where jack stands go. BMW’s manual shows the four points for the jack and says nothing about stands |
| Underbody panels | draft | [SI B12 33 14](https://static.nhtsa.gov/odi/tsbs/2020/MC-10172490-9999.pdf)<br>[SI B51 11 19](https://static.nhtsa.gov/odi/tsbs/2019/MC-10159130-9999.pdf) | [51](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=51) | Screw positions |
| Wheels off and on | draft | [BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79)<br>[FCP M Sport front brakes](https://www.fcpeuro.com/blog/how-to-replace-bmw-f30-m-sport-front-brake-pads-rotors)<br>[IA Euro front differential](https://ia-euro.com/pages/bmw-n55-xdrive-front-differential-removal) | [36](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=36) | Wheel bolt torque: sources give 115, 120 and 140 N·m |
| Battery | draft | [F30 and F32 battery](https://www.justinbuice.com/blog/2022/8/22/how-to-replace-you-bmw-f30-battery)<br>[BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79)<br>[SI B61 13 05](https://static.nhtsa.gov/odi/tsbs/2024/MC-10249027-0001.pdf)<br>[IA Euro battery](https://ia-euro.com/pages/bmw-n55-battery-replacement) (not read, sign-up) | [61](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=61) | Clamp and bracket torques. Order: negative off first, on last |
| Fuses: get to both boxes | ready | [BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79) |  |  |

## Oil and fluids

| Job | State | Built from | Parts diagrams | Still missing |
| --- | --- | --- | --- | --- |
| Engine oil and filter | to read | [SI B11 01 15](https://static.nhtsa.gov/odi/tsbs/2018/MC-10135019-9999.pdf)<br>[BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79)<br>[FCP F30 oil change](https://www.fcpeuro.com/blog/how-to-change-the-oil-on-a-bmw-f30) (read in part)<br>[IA Euro oil change](https://ia-euro.com/pages/bmw-n55-oil-change) (not read, sign-up) | [11](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=11) | A guide with the steps, read in full. BMW already gives the amount and both torques |
| Oil and coolant level: check and top up | ready | [BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79) |  |  |
| Transmission oil | draft | [ZF 1087.754.107c](https://aftermarket.zf.com/app/controller/ti/download/Binary/207b8f86-028b-11f1-a321-00505690da53.pdf)<br>[FCP 8HP oil change](https://www.fcpeuro.com/blog/how-to-change-the-oil-in-a-zf-8-speed-transmission) | [24](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=24) | Pan bolt torque and order, lift points |
| Transfer case oil | draft | [SI B27 02 20](https://static.nhtsa.gov/odi/tsbs/2025/MC-11019579-0001.pdf)<br>[F30Post transfer case oil](https://f30.bimmerpost.com/forums/showthread.php?t=1973507) (read in part)<br>[F30Post transfer case torques](https://f30.bimmerpost.com/forums/showthread.php?t=1950339) (read in part) | [27](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=27) | BMW’s steps are for a newer transfer case. Oil and amount for this one, and the reset |
| Front differential oil | draft | [FCP front differential oil](https://www.fcpeuro.com/blog/how-to-replace-bmw-f30-front-differential-fluid-bmw-xdrive) (read in part)<br>[IA Euro front differential](https://ia-euro.com/pages/bmw-n55-xdrive-front-differential-removal) | [31](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=31) | Oil and amount for this car |
| Rear differential oil | draft | [FCP rear differential oil](https://www.fcpeuro.com/blog/how-to-replace-bmw-f30-rear-differential-fluid)<br>[F30Post rear differential oil](https://f30.bimmerpost.com/forums/showthread.php?t=1698716) (read in part) | [33](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=33) | Oil and amount for this car |
| Brake fluid | to read | [IA Euro brake fluid](https://ia-euro.com/pages/bmw-n55-brake-fluid-flush) (not read, sign-up) | [34](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=34) | Steps and bleeding order |

## Engine

| Job | State | Built from | Parts diagrams | Still missing |
| --- | --- | --- | --- | --- |
| Oil leak: does it need a repair? | ready | [SI B01 04 14](https://static.nhtsa.gov/odi/tsbs/2014/MC-10148087-9999.pdf) |  |  |
| Crankcase vent valve test | ready | [SI B11 03 08](https://static.nhtsa.gov/odi/tsbs/2018/MC-10145282-9999.pdf) |  |  |
| Valve cover | draft | [IA Euro valve cover](https://ia-euro.com/pages/bmw-n55-valve-cover-replacement)<br>[FCP valve cover](https://www.fcpeuro.com/blog/how-to-replace-valve-cover-bmw-n55-engine-x5-x3-335i) (read in part)<br>[F30Post valve cover](https://f30.bimmerpost.com/forums/showthread.php?p=23967819) | [11](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=11) | The torques are from parts sellers: look them up. Screw order |
| Oil filter housing gasket | draft | [IA Euro oil filter housing](https://ia-euro.com/pages/bmw-n55-oil-filter-housing-gasket)<br>[FCP oil filter housing](https://www.fcpeuro.com/blog/how-to-fix-a-leaky-oil-filter-housing-on-an-n51-n52-n54-or-n55-engine)<br>[F30Post oil filter housing](https://f30.bimmerpost.com/forums/showthread.php?p=21538399) (not read)<br>[SI B11 14 15](https://static.nhtsa.gov/odi/tsbs/2016/MC-10150903-9999.pdf) | [11](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=11) | Two sellers agree on every torque. Confirm them, and the manifold steps for this body |
| Oil pan gasket | draft | [IA Euro oil pan gasket](https://ia-euro.com/pages/bmw-n55-oil-pan-gasket)<br>[IA Euro front differential](https://ia-euro.com/pages/bmw-n55-xdrive-front-differential-removal) | [11](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=11) | The torques are from parts sellers: look them up |
| Spark plugs and coils | draft | [FCP spark plugs](https://www.fcpeuro.com/blog/how-to-replace-spark-plugs-bmw-n55-engine-x5-x3-335i)<br>[IA Euro plugs and coils](https://ia-euro.com/pages/bmw-n55-spark-plugs) (not read, sign-up)<br>[SI B12 15 15](https://static.nhtsa.gov/odi/tsbs/2015/MC-10147664-9999.pdf) | [12](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=12) | Plug and coil torques for this car |
| Charge pipes and intercooler | draft | [Turner charge pipe guide](http://bd8ba3c866c8cbc330ab-7b26c6f3e01bf511d4da3315c66902d6.r6.cf1.rackcdn.com/PDF_24592_BMW_N55_Turner_Charge_Pipe_Kit_Installation.pdf)<br>[Injen charge pipe guide](https://injen.com/pdf/187439)<br>[IA Euro charge pipe](https://ia-euro.com/pages/bmw-n55-charge-pipe-replacement) (not read, sign-up) | [13](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=13), [17](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=17) | Whether xDrive changes the way out. Torques |
| Turbocharger | draft | [IA Euro turbo and its lines](https://ia-euro.com/pages/bmw-n55-turbo-leaks)<br>[VTT turbo guide](https://vargasturbo.com/wp-content/uploads/2021/04/N55-Turbo-install-guide_parts.pdf) (read in part)<br>[Dinan turbo guide](https://documents.dinancars.com/d310-0110a.pdf) (read in part) | [11](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=11), [18](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=18) | The xDrive way, with the manifold off |
| Drive belt and tensioner | draft | [IA Euro drive belt](https://ia-euro.com/pages/bmw-n55-drive-belt-tensioner) | [11](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=11) | The torques are from parts sellers: look them up |
| Injectors | to read | [IA Euro injectors](https://ia-euro.com/pages/bmw-n55-fuel-injector-replacement) (not read, sign-up)<br>[SI B13 03 15](https://static.nhtsa.gov/odi/tsbs/2017/MC-10146632-9999.pdf) | [13](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=13) | Steps and torques. BMW’s bulletin only says which injector fits |
| High pressure fuel pump | to read | [IA Euro high pressure pump](https://ia-euro.com/pages/bmw-n55-high-pressure-fuel-pump) (not read, sign-up) | [13](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=13) | Steps and torques |
| VANOS units | needs source | [SI B01 10 14](https://static.nhtsa.gov/odi/tsbs/2018/MC-10135011-9999.pdf) (read in part)<br>[SI B12 26 14](https://static.nhtsa.gov/odi/tsbs/2016/MC-10151171-9999.pdf) | [11](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=11) | Steps and bolts for the 2016 N55 |

## Cooling

| Job | State | Built from | Parts diagrams | Still missing |
| --- | --- | --- | --- | --- |
| Thermostat stuck open: find out | ready | [SI B12 33 14](https://static.nhtsa.gov/odi/tsbs/2020/MC-10172490-9999.pdf) |  |  |
| Thermostat | draft | [F30 N55 thermostat](https://www.badbread.com/thermostat/)<br>[Video: F30 N55 thermostat](https://www.youtube.com/watch?v=Gr9zjlFzgh8) (not read)<br>[IA Euro expansion tank](https://ia-euro.com/pages/bmw-n55-expansion-tank-replacement) (not read, sign-up) | [11](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=11) | Torques |
| Water pump | draft | [F30 N55 water pump](https://gotchagarage.com/bmw-n55-f30-335i-2013-water-pump-and-thermostat-replacement/)<br>[Video: xDrive N55 water pump](https://www.youtube.com/watch?v=LOB0frIfOZ8) (not read)<br>[Dinan turbo guide](https://documents.dinancars.com/d310-0110a.pdf) (read in part) | [11](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=11) | How it comes out with xDrive, and torques |
| Radiator | to read | [IA Euro radiator](https://ia-euro.com/pages/bmw-f30-335i-n55-radiator) (not read, sign-up) | [17](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=17) | Steps and torques, and whether the car has the second coolant radiator |

## Drivetrain

| Job | State | Built from | Parts diagrams | Still missing |
| --- | --- | --- | --- | --- |
| Transmission cooler line leak | needs source | [SI B24 02 15](https://static.nhtsa.gov/odi/tsbs/2016/MC-10146786-9999.pdf) | [17](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=17), [24](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=24) | Steps and torques. BMW’s bulletin only says to replace lines and O-rings together |
| Front axle shafts | draft | [FCP front axle shafts](https://www.fcpeuro.com/blog/how-to-replace-bmw-f30-xdrive-front-axle-shafts-seals)<br>[IA Euro front differential](https://ia-euro.com/pages/bmw-n55-xdrive-front-differential-removal) | [31](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=31) | Confirm the torques. Sources disagree on the ball joint nut |
| Front differential | draft | [IA Euro front differential](https://ia-euro.com/pages/bmw-n55-xdrive-front-differential-removal) | [31](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=31) | Every torque is from one seller: look them up |
| Driveshaft | needs source | [SI B26 01 16](https://static.nhtsa.gov/odi/tsbs/2016/MC-10151358-9999.pdf) | [26](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=26) | Steps and torques. BMW’s bulletin has the part numbers for the F36 with N55 |
| Rear output shafts | needs source | [SI B33 02 15](https://static.nhtsa.gov/odi/tsbs/2015/MC-10147769-9999.pdf) | [33](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=33) | Steps and torques |
| Transfer case | needs source | [SI B27 03 15](https://static.nhtsa.gov/odi/tsbs/2015/MC-10151404-9999.pdf)<br>[SI B27 04 15](https://static.nhtsa.gov/odi/tsbs/2015/MC-10147241-9999.pdf) | [27](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=27) | Steps and torques |

## Suspension and steering

| Job | State | Built from | Parts diagrams | Still missing |
| --- | --- | --- | --- | --- |
| Front control arms and tension struts | draft | [FCP front control arms](https://www.fcpeuro.com/blog/how-to-replace-bmw-f30-front-control-arms)<br>[F30Post tension strut](https://f30.bimmerpost.com/forums/showthread.php?t=1613547) (read in part)<br>[034 front subframe guide](https://www.034motorsport.com/docs/034-402-1024_Install_Instructions.pdf) (read in part) | [31](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=31) | Sources disagree on the ball joint nuts |
| Tie rods | draft | [IA Euro front differential](https://ia-euro.com/pages/bmw-n55-xdrive-front-differential-removal)<br>[SI B32 08 19](https://static.nhtsa.gov/odi/tsbs/2019/MC-10166230-9999.pdf) | [32](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=32) | Sources disagree on the nut. BMW’s bulletin is for cars without variable sport steering |
| Front wheel bearings | to read | [FCP front wheel bearings](https://www.fcpeuro.com/blog/how-to-replace-bmw-f30-front-wheel-bearings-bmw-xdrive-328i-330i) (read in part) | [31](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=31) | Read the FCP guide in full, then confirm its torques |
| Struts, springs and shocks | to read | [FCP struts and shocks](https://www.fcpeuro.com/blog/how-to-install-coilovers-on-a-bmw-f30-xdrive-320i-328i-328d-335i) (read in part)<br>[034 rear subframe guide](https://www.034motorsport.com/docs/034-402-1025_Install_Instructions.pdf) (read in part) | [31](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=31), [33](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=33) | Read the FCP guide in full, then confirm its torques. The adaptive dampers have a cable each |

## Brakes

| Job | State | Built from | Parts diagrams | Still missing |
| --- | --- | --- | --- | --- |
| Front pads and discs | draft | [FCP M Sport front brakes](https://www.fcpeuro.com/blog/how-to-replace-bmw-f30-m-sport-front-brake-pads-rotors)<br>[BMW brake instructions](https://rparts-sites.s3.amazonaws.com/c9da6b63e26b3287a6a68fe8ee3a4330/design/installation%20instructions/F2x%20F3x%20M%20Perf%20BBK.pdf)<br>[SI B34 05 17](https://static.nhtsa.gov/odi/tsbs/2020/MC-10178996-9999.pdf)<br>[BimmerWorld brake sizes](https://www.bimmerworld.com/About-Us/F30-M-Sport-Brakes/) | [34](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=34) | BMW’s torques for the caliper and wheel bolts |
| Rear pads and discs | draft | [FCP M Sport rear brakes](https://www.fcpeuro.com/blog/how-to-replace-bmw-f30-rear-brake-pads-rotors-m-sport)<br>[BMW brake instructions](https://rparts-sites.s3.amazonaws.com/c9da6b63e26b3287a6a68fe8ee3a4330/design/installation%20instructions/F2x%20F3x%20M%20Perf%20BBK.pdf)<br>[BimmerWorld brake sizes](https://www.bimmerworld.com/About-Us/F30-M-Sport-Brakes/) | [34](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=34) | BMW’s torques for the caliper and wheel bolts, and how to set the parking brake shoes |
| Wheel speed sensor | needs source | [SI B34 06 16](https://static.nhtsa.gov/odi/tsbs/2016/MC-10147015-9999.pdf) | [34](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=34) | Steps and bolt torque. BMW’s bulletin only says how to find the bad sensor |

## Body, doors and lights

| Job | State | Built from | Parts diagrams | Still missing |
| --- | --- | --- | --- | --- |
| Front bumper | needs source | [BMW front bumper instructions](https://rparts-sites.s3.amazonaws.com/c9da6b63e26b3287a6a68fe8ee3a4330/design/installation%20instructions/51952318192%20Install%20Instr.pdf) (read in part)<br>[BMW trim instructions](https://rparts-sites.s3.amazonaws.com/c9da6b63e26b3287a6a68fe8ee3a4330/design/installation%20instructions/F32%20F33%20F36%20M%20Performance%20Aero%20Components%20Installation%20Instructions.pdf) (read in part) | [51](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=51) | Steps for the F36 bumper with the M aerodynamics package. BMW’s F30 instructions show the same kind, with its sensors and cameras |
| Front door trim | draft | [SI B51 10 14](https://static.nhtsa.gov/odi/tsbs/2014/MC-10148270-9999.pdf)<br>[SI B51 32 16](https://static.nhtsa.gov/odi/tsbs/2016/MC-10146830-9999.pdf) | [51](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=51) | The F36 door’s own clips |
| Door that doesn’t open from outside | draft | [SI B51 23 15](https://static.nhtsa.gov/odi/tsbs/2016/MC-10151318-9999.pdf)<br>[SI B51 38 16](https://static.nhtsa.gov/odi/tsbs/2016/MC-10146896-9999.pdf) | [51](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=51) | How the door handle support comes out. BMW’s pictures are from its bulletin for cars built in October 2015 |
| Headlight | needs source | [SI B63 05 16](https://static.nhtsa.gov/odi/tsbs/2018/MC-10136355-9999.pdf)<br>[BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79) | [63](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=63) | How the headlight comes out. BMW’s manual leaves the xenon parts to a shop, because of their high voltage |
| Front turn signal bulb | ready | [BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79) | [63](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=63) |  |
| Tail light and its bulbs | ready | [BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79)<br>[SI B63 09 17](https://static.nhtsa.gov/odi/tsbs/2023/MC-10235202-9999.pdf) | [63](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=63) |  |
| Wiper blades | ready | [BMW F36 owner’s manual](https://pdfarchiv-next-backend.api.bmw/api/download?uuid=6363f9c2-4efb-469e-a8df-acb7484cce79) | [61](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=61) |  |

## Electrical and A/C

| Job | State | Built from | Parts diagrams | Still missing |
| --- | --- | --- | --- | --- |
| Wiring diagrams and connector views | needs source | [BMW ISTA](https://bmwtechinfo.bmwgroup.com/) (not read)<br>[Bentley B416](https://bentleypubs.com/product/b416/) (not read)<br>[F36 fuse diagrams](https://fuse-box.info/bmw/bmw-4-series-f32-f33-f36-2014-2020-fuses) (not read) |  | Only in ISTA and Bentley |
| Many warnings at once: K-CAN wiring | draft | [SI B61 03 15](https://static.nhtsa.gov/odi/tsbs/2017/MC-10146763-9999.pdf) |  | How the trim comes off at each place. Some of it has airbags behind it |
| Wipers or steering wheel buttons act up | draft | [SI B61 08 19](https://static.nhtsa.gov/odi/tsbs/2019/MC-10163049-9999.pdf)<br>[SI B61 24 17](https://static.nhtsa.gov/odi/tsbs/2018/MC-10145340-9999.pdf) | [61](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=61), [32](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=32) | Steering wheel off and on |
| A/C airflow drops: evaporator sensor | draft | [SI B64 06 13](https://static.nhtsa.gov/odi/tsbs/2021/MC-10205068-9999.pdf) | [64](https://www.realoem.com/bmw/enUS/partgrp?id=4B33-USA-02-2016-F36-BMW-435iX&mg=64) | Glove box and A/C panel off. For cars from October 2013 on, BMW first changes a setting with its own software |
| Blower doesn’t work: find out | ready | [SI B64 12 16](https://static.nhtsa.gov/odi/tsbs/2018/MC-10136357-9999.pdf) |  |  |
