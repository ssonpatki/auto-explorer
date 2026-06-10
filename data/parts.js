/* parts.js — component library for all vehicle systems */
const SYSTEMS = {

  overview: {
    label: "Vehicle Overview",
    color: "#2ddc60",
    groups: [
      {
        name: "GENERAL INFO",
        parts: [
          { id: "ov-make",  name: "Make & Model",    sub: "ID",  icon: "🚗", desc: "The manufacturer and model designation of the vehicle. Includes trim level, production year, and factory options.", function: "Identifies the vehicle in databases, parts lookups, and regulatory filings.", how: "Encoded in the VIN (Vehicle Identification Number), a 17-character string stamped on the dashboard and door jamb.", issues: ["VIN tampering indicates theft", "Title washing fraud"], interval: "N/A — static identifier" },
          { id: "ov-vin",   name: "VIN",             sub: "ID",  icon: "🔢", desc: "A unique 17-character alphanumeric code that identifies every individual vehicle manufactured worldwide.", function: "Uniquely identifies the vehicle for registration, insurance, recalls, and history reports.", how: "Each character position encodes specific information: country of origin, manufacturer, vehicle type, model year, plant, and sequential production number.", issues: ["Tampered VINs indicate stolen vehicles", "VIN cloning used in fraud"], interval: "Permanent — check on purchase" },
          { id: "ov-engine", name: "Engine Specs",   sub: "INFO", icon: "⚙️", desc: "Key specifications including displacement, cylinder count, compression ratio, and power output.", function: "Defines the performance envelope and fuel requirements of the vehicle.", how: "Displacement (liters) reflects total swept volume of all pistons. Horsepower and torque are measured on a dynamometer.", issues: ["Detuned engines from poor maintenance", "Undisclosed modifications on used cars"], interval: "Review at purchase and major service" }
        ]
      }
    ]
  },

  engine: {
    label: "Engine & Powertrain",
    color: "#ff8c42",
    groups: [
      {
        name: "COMBUSTION CORE",
        parts: [
          { id: "eng-piston",   name: "Pistons",          sub: "CORE",   icon: "⬛", desc: "Cylindrical components that reciprocate inside the engine cylinders, compressing the air-fuel mixture and transferring combustion force to the crankshaft via the connecting rod.", function: "Convert expanding combustion gases into linear mechanical motion.", how: "During intake, piston descends drawing in air-fuel. On compression stroke, it rises. At TDC, spark ignites mixture. Expanding gases force piston down (power stroke). Exhaust stroke expels gases.", issues: ["Piston ring wear causing oil burning (blue smoke)", "Piston slap noise when cold", "Seizure from overheating"], interval: "Inspect at 100,000–150,000 mi; typically replaced during engine rebuild" },
          { id: "eng-crankshaft", name: "Crankshaft",    sub: "CORE",   icon: "🔩", desc: "A long forged steel shaft with offset journals (throws) that convert the linear motion of pistons into rotational torque output.", function: "Transforms reciprocating motion into rotation that powers the transmission and accessories.", how: "Each piston's connecting rod attaches to a crank pin offset from the main journals. As pistons push down, the offset causes rotation. Counterweights balance the assembly.", issues: ["Spun rod bearings from low oil pressure", "Cracked crank from detonation", "Worn main bearings (knocking)"], interval: "Inspect bearings every 60,000 mi; crankshaft typically lasts engine lifetime" },
          { id: "eng-valves",   name: "Valves & Camshaft", sub: "CORE", icon: "⬡", desc: "Intake and exhaust valves control gas flow in and out of cylinders. The camshaft actuates them via lobes that push against lifters, pushrods (OHV), or rocker arms (DOHC).", function: "Precisely time the opening and closing of each cylinder's intake and exhaust ports.", how: "Cam lobes rotate once per 2 crankshaft revolutions (4-stroke). Lobe profiles determine lift, duration, and timing — the key variables tuned for performance vs. efficiency.", issues: ["Burnt exhaust valves from lean mixture", "Sticky valves from carbon buildup", "Bent valves if timing belt snaps"], interval: "Valve clearance adjustment: 30,000–60,000 mi (shim-type); timing belt: 60,000–100,000 mi" },
          { id: "eng-sparkplug", name: "Spark Plugs",    sub: "IGNITION", icon: "⚡", desc: "Small electrodes threaded into the cylinder head that deliver a precisely-timed high-voltage spark to ignite the compressed air-fuel mixture.", function: "Initiate combustion at the optimal point in the piston cycle (typically a few degrees before TDC).", how: "The ignition coil steps voltage up to 20,000–40,000V. The plug's center electrode and ground strap create a spark across a precise gap (typically 0.028–0.060 inches).", issues: ["Fouled plugs cause misfires and rough idle", "Worn electrodes reduce fuel economy", "Cracked insulators cause ignition failure"], interval: "Copper: 30,000 mi | Iridium/Platinum: 60,000–100,000 mi" },
          { id: "eng-fuel-injector", name: "Fuel Injectors", sub: "FUEL", icon: "💧", desc: "Electronically-controlled solenoid valves that spray a precise, atomized mist of fuel directly into the intake port or combustion chamber.", function: "Deliver the exact fuel quantity commanded by the ECU to achieve the target air-fuel ratio.", how: "The ECU calculates injector pulse width (open duration) based on MAF, MAP, TPS, and O2 sensor inputs. Piezo or solenoid actuators open the needle valve against ~50-2,900 PSI (port vs GDI).", issues: ["Clogged injectors causing lean misfire", "Leaking injectors causing rich mixture and fouled plugs", "Carbon buildup on GDI injectors"], interval: "Clean every 30,000 mi; replace at 100,000 mi or on failure" }
        ]
      },
      {
        name: "POWERTRAIN",
        parts: [
          { id: "eng-trans",  name: "Transmission",   sub: "DRIVETRAIN", icon: "⚙️", desc: "A multi-ratio gearbox that multiplies engine torque for low-speed acceleration and allows the engine to operate in its efficient RPM range at highway speeds.", function: "Matches engine output to wheel speed requirements across all driving conditions.", how: "Automatic units use a torque converter plus planetary gearsets shifted by hydraulic/electronic solenoids. DCTs use two clutch packs. CVTs use a belt/chain between variable-diameter pulleys.", issues: ["Slipping clutches (automatics)", "Shudder on light throttle (CVT/torque converter)", "Gear hunting (TCU calibration)"], interval: "Fluid: 30,000–60,000 mi (severe) or 60,000–100,000 mi (normal)" },
          { id: "eng-turbo",  name: "Turbocharger",   sub: "FORCED-AIR", icon: "🌀", desc: "An exhaust-driven centrifugal compressor that forces more air into the engine, enabling greater fuel combustion and significantly higher power from a smaller displacement engine.", function: "Increase volumetric efficiency beyond what the engine could achieve naturally aspirated.", how: "Exhaust gases spin a turbine wheel. The turbine shaft drives a compressor wheel on the intake side. A wastegate bypasses exhaust to limit boost pressure. Intercooler cools compressed charge air.", issues: ["Turbo lag", "Oil-starved bearing failure from hot shutdown", "Wastegate rattle", "Boost leaks from cracked couplers"], interval: "Change oil every 5,000 mi; let engine idle 60 sec before shutdown after hard driving" }
        ]
      }
    ]
  },

  drivetrain: {
    label: "Drivetrain & Steering",
    color: "#42b8ff",
    groups: [
      {
        name: "POWER TRANSFER",
        parts: [
          { id: "dr-driveshaft", name: "Drive Shaft",     sub: "TRANSFER", icon: "━", desc: "A steel or aluminum tube that transmits rotational torque from the transmission/transfer case to the differential(s), spanning the distance between components.", function: "Transfer rotational power along the vehicle's length while accommodating angle changes from suspension movement.", how: "Universal joints (U-joints) or constant velocity (CV) joints at each end allow angular misalignment. The shaft is balanced to minimize vibration at high speeds.", issues: ["Worn U-joints cause vibration and clunking", "Out-of-balance vibration at speed", "Slip yoke binding (grease starvation)"], interval: "Inspect U-joints every 30,000 mi; grease if applicable" },
          { id: "dr-differential", name: "Differential", sub: "TRANSFER", icon: "⚙️", desc: "A gear assembly that splits torque between two wheels while allowing them to rotate at different speeds — essential when cornering, as the outer wheel travels farther than the inner.", function: "Allow the driven wheels to rotate at different speeds during turns without binding or tire scrub.", how: "Side gears and spider gears inside a ring-and-pinion assembly allow speed differentiation. Limited-slip differentials add clutch packs or Torsen gears to resist excessive speed difference.", issues: ["Whine from worn ring-and-pinion", "Chatter from limited-slip clutches (use correct fluid)", "Seal leaks"], interval: "Fluid: 30,000–60,000 mi; inspect seals annually" },
          { id: "dr-cv-joint", name: "CV Joints / Axles", sub: "HALFSHAFT", icon: "🔗", desc: "Constant Velocity joints connect the transmission to the drive wheels in FWD and AWD vehicles, allowing power transfer through the wide steering angles of the front wheels.", function: "Transmit torque at a constant rotational speed regardless of joint angle, eliminating vibration.", how: "Ball-and-groove (Rzeppa) outer joints handle steering angles up to ~50°. Tripod inner joints allow axle plunge as suspension moves. Rubber boots seal lubricating grease inside.", issues: ["Torn CV boot accelerates grease loss and joint failure", "Clicking on turns indicates worn outer joint", "Clunking on acceleration indicates inner joint wear"], interval: "Inspect boots every 30,000 mi; replace torn boots immediately; joints at 80,000–150,000 mi" }
        ]
      },
      {
        name: "STEERING",
        parts: [
          { id: "dr-rack",   name: "Rack & Pinion",     sub: "STEERING", icon: "↔️", desc: "The primary steering gear translating rotational input from the steering wheel into lateral motion of the tie rods, which push/pull the wheel knuckles to change direction.", function: "Convert steering wheel rotation into precise lateral wheel angle changes.", how: "A pinion gear on the steering column meshes with a linear rack. Turning the wheel rotates the pinion, sliding the rack left or right. Electric power steering adds a motor to reduce effort.", issues: ["Loose steering (worn rack bushings)", "Binding or stiff (damaged seals or EPS motor)", "Leak (hydraulic rack)"], interval: "Inspect boots and fluid annually; flush hydraulic PS fluid every 3 years" },
          { id: "dr-suspension", name: "Suspension",    sub: "HANDLING", icon: "🔧", desc: "The system of springs, control arms, struts, and bushings that isolates the chassis from road impacts while maintaining consistent tire contact and wheel alignment.", function: "Maximize tire grip by keeping wheels in contact with the road surface while isolating occupants from bumps.", how: "MacPherson struts combine spring and shock absorber in one unit. Double-wishbone designs use two control arms for precise geometry. Multi-link rear suspensions optimize both handling and ride.", issues: ["Worn struts cause excess body motion and longer stopping distances", "Worn sway bar links cause clunking", "Failed control arm bushings cause wandering"], interval: "Struts/shocks: 50,000–75,000 mi; ball joints: 70,000–150,000 mi; tie rods: 75,000 mi" }
        ]
      }
    ]
  },

  electrical: {
    label: "Electrical System",
    color: "#ffe042",
    groups: [
      {
        name: "POWER GENERATION & STORAGE",
        parts: [
          { id: "el-battery",    name: "12V Battery",      sub: "STORAGE",   icon: "🔋", desc: "A lead-acid (or AGM in start-stop vehicles) electrochemical cell that stores electrical energy and provides the burst of current needed to crank the starter motor.", function: "Supply high-current power for engine starting and maintain electrical systems when the alternator is off.", how: "Lead plates in sulfuric acid electrolyte undergo chemical reactions during charge/discharge. AGM (Absorbent Glass Mat) batteries resist vibration and allow more cycling for start-stop systems.", issues: ["Weak crank in cold weather (sulfation)", "Parasitic drain kills battery overnight", "Swollen case from overcharging"], interval: "Test annually after 3 years; replace every 3–5 years" },
          { id: "el-alternator", name: "Alternator",       sub: "GENERATION", icon: "⚡", desc: "A belt-driven AC generator that recharges the battery and powers all electrical loads while the engine runs, converting mechanical energy into electrical energy.", function: "Maintain battery charge and power all vehicle electrical systems during operation.", how: "Rotating field windings in a stator generate 3-phase AC current. A rectifier converts it to DC. A voltage regulator (internal or external) maintains 13.5–14.5V output.", issues: ["Whining bearing (failing alternator)", "Undercharge warning light", "Overcharge damaging electronics"], interval: "Inspect belt every 30,000 mi; alternator typically lasts 100,000–150,000 mi" },
          { id: "el-starter",    name: "Starter Motor",    sub: "CRANKING",  icon: "🔌", desc: "An electric motor with a solenoid-actuated pinion gear that engages the engine's flexplate ring gear to crank the engine for starting.", function: "Rotate the engine fast enough (typically 200+ RPM) to initiate the combustion cycle.", how: "When the key is turned or the start button is pressed, the solenoid engages the Bendix drive gear into the ring gear while simultaneously connecting high current from the battery to the motor.", issues: ["Click but no crank (solenoid or bad connection)", "Slow crank (weak battery or starter draw)", "Starter stays engaged (solenoid stuck)"], interval: "Typically 80,000–150,000 mi; no routine service required" }
        ]
      },
      {
        name: "CONTROL SYSTEMS",
        parts: [
          { id: "el-ecu",  name: "Engine Control Unit",  sub: "ECU/PCM",  icon: "💻", desc: "The primary engine management computer that reads dozens of sensor inputs and calculates fuel injection timing and duration, ignition timing, variable valve timing, and emission control outputs.", function: "Optimize engine combustion for power, efficiency, and emissions compliance in real time.", how: "The ECU runs closed-loop control algorithms using oxygen sensor feedback to maintain stoichiometric combustion (λ=1). Adaptive fuel trim learns injector aging and intake air leaks.", issues: ["Fault codes from failed sensors trigger check engine light", "Corrupted flash memory requires reflashing", "Water intrusion causes intermittent faults"], interval: "No routine service; update software when TSBs are issued" },
          { id: "el-sensors", name: "Sensors (O2/MAF/MAP)", sub: "INPUT",  icon: "📡", desc: "The network of sensors that provide real-time data to the ECU: Oxygen (O2) sensors measure exhaust oxygen content; MAF meters incoming air mass; MAP measures manifold pressure; TPS tracks throttle position.", function: "Feed accurate real-world data to the ECU so it can calculate correct fueling and ignition.", how: "O2 sensors use a zirconia element that generates voltage proportional to the difference between exhaust and ambient oxygen. Wideband sensors measure precise lambda values. MAF sensors use a hot-wire that cools as air flows past it.", issues: ["Lazy O2 sensor causes poor fuel economy", "Contaminated MAF from oily air filter", "Failed MAP causes no-start or rich condition"], interval: "O2 sensors: 60,000–100,000 mi; MAF: clean every 30,000 mi" }
        ]
      }
    ]
  },

  braking: {
    label: "Braking & Wheels",
    color: "#ff4d4d",
    groups: [
      {
        name: "BRAKING SYSTEM",
        parts: [
          { id: "br-rotors",  name: "Brake Rotors",    sub: "DISC",    icon: "⭕", desc: "Vented cast-iron discs attached to the wheel hub that rotate with the wheel. The caliper's brake pads clamp against both faces of the rotor to create friction and decelerate the vehicle.", function: "Provide the friction surface for the brake pads and dissipate kinetic energy as heat.", how: "Vented rotors have cooling fins between the two friction faces, allowing airflow to dissipate heat during repeated braking. Performance cars use slotted or cross-drilled rotors for better heat and gas escape.", issues: ["Warped rotors cause pedal pulsation (heat cycling)", "Scored rotors from worn-through pads", "Rust grooves after sitting"], interval: "Measure thickness every brake service; replace when at minimum thickness or warped" },
          { id: "br-pads",    name: "Brake Pads",      sub: "FRICTION", icon: "▬", desc: "Friction material bonded to a metal backing plate. The hydraulic caliper pistons press the pads against the rotor surfaces, creating the friction force that decelerates the vehicle.", function: "Convert kinetic energy into heat through controlled friction with the brake rotor.", how: "Modern pads use non-asbestos organic (NAO), semi-metallic, or ceramic compounds. Ceramic pads are quieter and produce less dust. Semi-metallic pads handle heat better for heavy use.", issues: ["Squeal from wear indicators (replace now)", "Grinding (metal on metal — rotor damage)", "Fade from overheating on sustained descents"], interval: "Every 25,000–70,000 mi depending on pad compound and driving style" },
          { id: "br-abs",     name: "ABS / Brake Controller", sub: "CONTROL", icon: "🔲", desc: "Anti-lock Brake System uses wheel speed sensors and a hydraulic modulator to rapidly pulse brake pressure (up to 15 times/sec) preventing wheel lockup during hard braking.", function: "Maintain steering ability during maximum braking by preventing wheel lockup.", how: "Individual wheel speed sensors detect deceleration exceeding a threshold. The ABS module reduces hydraulic pressure to that wheel via the modulator valves, allows it to spin up, then reapplies pressure.", issues: ["ABS light on (usually wheel speed sensor)", "Pulsing pedal during ABS activation (normal)", "No ABS function with light on"], interval: "No routine service; inspect sensors with brake service" }
        ]
      },
      {
        name: "WHEELS & TIRES",
        parts: [
          { id: "br-tires",   name: "Tires",           sub: "CONTACT",  icon: "⬤", desc: "Pneumatic rubber tires that form the only contact between the vehicle and road surface, responsible for acceleration, braking, cornering, and load-bearing.", function: "Provide traction, steering response, ride comfort, and load support through the contact patch.", how: "Radial construction uses plies running perpendicular to travel, with steel belts under the tread. Tread patterns channel water away (aquaplaning prevention). Tire compounds balance grip vs wear.", issues: ["Uneven wear from alignment/inflation issues", "Cupping from worn shocks", "Sidewall bubbles (impact damage — replace immediately)"], interval: "Rotate every 5,000–8,000 mi; align every 2 years; replace when tread depth reaches 2/32\"" },
          { id: "br-wheel-bearing", name: "Wheel Bearings", sub: "HUB",  icon: "🔘", desc: "Precision ball or tapered roller bearings that allow the wheel hub to rotate smoothly around the stationary spindle/axle while supporting radial and axial loads.", function: "Support vehicle weight and lateral cornering loads while allowing the wheel to spin freely.", how: "Modern vehicles use sealed hub bearing assemblies (HBAs) pressed into the knuckle. They contain two rows of ball bearings pre-packed with grease and sealed for life.", issues: ["Humming or growling noise at speed (load-sensitive)", "Noise changes when weaving (indicates which side)", "Loose wheel feel (failed bearing)"], interval: "Sealed bearings last 75,000–150,000 mi; no routine service; replace on noise/play" }
        ]
      }
    ]
  },

  cooling: {
    label: "Cooling & Lubrication",
    color: "#42ffd8",
    groups: [
      {
        name: "COOLING CIRCUIT",
        parts: [
          { id: "co-radiator",   name: "Radiator",        sub: "HEAT EXCHANGE", icon: "▦", desc: "A cross-flow or down-flow heat exchanger mounted in front of the engine that dissipates heat from the coolant by passing it through tubes surrounded by thin aluminum fins exposed to airflow.", function: "Reject engine combustion heat to the atmosphere, maintaining safe coolant temperatures.", how: "Hot coolant from the engine enters the top or side tank and flows through hundreds of narrow tubes between aluminum fins. Ram air and the cooling fan create airflow that absorbs heat from the fins.", issues: ["Clogged with bugs/debris reducing airflow", "Internal scale buildup (hard water)", "Plastic tank cracks at high mileage"], interval: "Flush coolant every 30,000–50,000 mi or 2 years; inspect radiator annually" },
          { id: "co-thermostat", name: "Thermostat",      sub: "TEMP CONTROL", icon: "🌡️", desc: "A wax-pellet or electronic valve in the coolant circuit that remains closed while the engine warms up (directing coolant to bypass the radiator) and opens when the target temperature is reached.", function: "Allow rapid warm-up and maintain optimal operating temperature for efficiency and emissions.", how: "A wax element expands as temperature rises, mechanically opening the valve against a spring at its rated temperature (typically 185–205°F). Stuck closed = overheating; stuck open = slow warm-up.", issues: ["Stuck closed causes rapid overheating", "Stuck open causes poor fuel economy and heater performance", "Failing early (erratic temp gauge)"], interval: "Replace with every coolant flush or at water pump replacement" },
          { id: "co-water-pump", name: "Water Pump",      sub: "CIRCULATION", icon: "🔄", desc: "A centrifugal pump driven by the timing belt, timing chain, or accessory belt that circulates coolant through the engine block, cylinder head, heater core, and radiator.", function: "Continuously circulate coolant to transfer heat from the engine to the radiator and heater core.", how: "An impeller wheel spins inside the pump housing, creating low pressure at the center and drawing coolant in, then ejecting it at higher pressure through the outlet. Most use a mechanical seal and bearing.", issues: ["Weeping seal (coolant drip from weep hole)", "Bearing failure (grinding noise)", "Impeller erosion from incorrect coolant"], interval: "Timing-belt driven: replace with belt (60,000–100,000 mi); chain-driven: replace at failure" }
        ]
      },
      {
        name: "LUBRICATION",
        parts: [
          { id: "co-oil",    name: "Engine Oil & Filter",  sub: "LUBE",  icon: "🛢️", desc: "Multi-viscosity synthetic or conventional motor oil that forms a hydrodynamic film between all moving engine surfaces, reducing friction, cooling hot components, and suspending combustion byproducts.", function: "Prevent metal-to-metal contact in the engine, cool pistons and bearings, clean, and protect against corrosion.", how: "The oil pump draws oil from the sump, pressurizes it through the filter, and distributes it via drillings in the block and head to main bearings, rod bearings, camshaft, and valvetrain. Oil returns to the sump by gravity.", issues: ["Low oil pressure light (critical — stop engine)", "Sludge from extended drain intervals", "Oil consumption from worn rings or valve seals"], interval: "Full synthetic: 7,500–10,000 mi; conventional: 3,000–5,000 mi; check level monthly" },
          { id: "co-oil-pump", name: "Oil Pump",          sub: "LUBE",  icon: "⚙️", desc: "A positive-displacement gear or rotor pump mounted in the oil pan or front cover, driven directly from the crankshaft, that pressurizes engine oil and distributes it throughout the lubrication system.", function: "Maintain sufficient oil pressure (typically 25–65 PSI at operating temperature) at all engine speeds.", how: "Gear-type pumps use two meshing gears to trap oil between teeth and pump housing, displacing it from inlet to outlet. Pressure-relief valves limit maximum pressure to protect engine seals.", issues: ["Worn gears reduce pressure at idle", "Screen clogged from sludge (use correct oil intervals)", "Failure is catastrophic — causes bearing seizure"], interval: "No routine service; ensure clean oil at all times; inspect at major engine work" }
        ]
      }
    ]
  },

  body: {
    label: "Body / Interior / Safety",
    color: "#c842ff",
    groups: [
      {
        name: "BODY STRUCTURE",
        parts: [
          { id: "bo-unibody",  name: "Unibody / Frame",  sub: "STRUCTURE", icon: "🔲", desc: "The unitized body construction (unibody) or separate body-on-frame design that forms the structural foundation of the vehicle, providing rigidity, crash energy management, and mounting points for all components.", function: "Support all vehicle loads (powertrain, passengers, cargo) and manage crash energy to protect occupants.", how: "High-strength steel stampings are spot-welded into a rigid cage. Crumple zones at the front and rear are engineered to deform progressively, absorbing impact energy before it reaches the passenger cell.", issues: ["Rust in rocker panels and frame rails", "Crash damage compromises crash performance", "Poor repairs create stress risers"], interval: "Inspect for rust annually in salt-belt regions; professional repair after any significant collision" },
          { id: "bo-pillars",  name: "A/B/C Pillars",   sub: "CAGE",      icon: "║", desc: "The vertical or diagonal roof support structures — A-pillars flank the windshield, B-pillars are between front and rear doors, and C-pillars support the rear of the roof.", function: "Maintain roof integrity during rollover events and support the windshield and side glass.", how: "Pillars use ultra-high-strength boron steel (UHSS) that cannot be heat-straightened after collision — they must be replaced. Advanced High-Strength Steel (AHSS) is used for optimal weight and strength.", issues: ["Damaged pillars must be replaced — not straightened", "Rust at pillar bases from sunroof drains", "Improper repair compromises rollover protection"], interval: "Inspect at every major collision repair; check for rust annually" }
        ]
      },
      {
        name: "SAFETY SYSTEMS",
        parts: [
          { id: "bo-airbags",  name: "Airbags / SRS",   sub: "PASSIVE",  icon: "⬜", desc: "A supplemental restraint system (SRS) consisting of inflatable nylon bags in the steering wheel, dashboard, door panels, and roof rails that deploy in milliseconds during a collision.", function: "Reduce head and chest injury by cushioning occupants from hard surfaces during collision.", how: "Crash sensors detect deceleration exceeding a threshold and trigger pyrotechnic inflators (sodium azide) that fill bags with nitrogen gas in ~30ms. Vented holes release gas immediately after occupant contact.", issues: ["Takata airbag recall (check your VIN)", "SRS light on (system disabled — fix immediately)", "Deployed bags must be replaced with full SRS inspection"], interval: "No routine service; check SRS light at every service; check recall status by VIN" },
          { id: "bo-adas",     name: "ADAS Sensors",    sub: "ACTIVE",   icon: "📷", desc: "Advanced Driver Assistance System hardware including front-facing cameras, radar units (front and rear), ultrasonic sensors, and on some vehicles, LIDAR for lane-keeping, adaptive cruise, and automatic emergency braking.", function: "Detect objects, lane markings, and traffic signs to warn the driver or autonomously intervene.", how: "Camera-based systems use neural networks for object classification. Radar measures velocity via Doppler shift. Sensor fusion combines multiple inputs for reliable detection across weather conditions.", issues: ["Windshield replacement requires camera recalibration", "Radar blocked by debris or ice", "Misaligned sensors reduce accuracy (recalibrate after collision)"], interval: "Recalibrate after windshield replacement, collision repair, or suspension work" },
          { id: "bo-seatbelts", name: "Seatbelts",      sub: "PASSIVE",  icon: "🔒", desc: "Three-point restraints with pyrotechnic pre-tensioners and load limiters that restrain occupants during a crash, working in conjunction with airbags as part of the overall SRS.", function: "Prevent occupants from moving forward during collision, distributing restraint force across chest and hip.", how: "Pre-tensioners use a small explosive to instantly retract belt slack at impact. Load limiters allow controlled belt pay-out to reduce chest injury. Retractors lock under deceleration via inertia-sensitive locking.", issues: ["Pre-tensioner deploys in crash (must replace)", "Frayed or damaged webbing (replace)", "Faulty retractor (belt doesn't retract smoothly)"], interval: "Inspect webbing annually; replace after any deployment; replace frayed/damaged belts" }
        ]
      }
    ]
  }
};

// Flatten for quick ID lookup
const PARTS_BY_ID = {};
Object.values(SYSTEMS).forEach(sys => {
  sys.groups.forEach(g => {
    g.parts.forEach(p => { PARTS_BY_ID[p.id] = { ...p, system: sys.label }; });
  });
});
