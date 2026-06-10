/* vehicles.js — vehicle metadata & system hotspot positions */
const VEHICLES = {
  sedan: {
    name: "2024 Toyota Camry",
    type: "Sedan",
    engine: "2.5L 4-Cylinder",
    hp: 203,
    transmission: "8-Speed Automatic",
    drive: "FWD",
    color: "#2a3c6e",
    // Hotspot positions as % of canvas (x,y)
    systemHotspots: {
      engine:     [{ x: 30, y: 42, label: "Engine Bay" }, { x: 26, y: 55, label: "Transmission" }],
      drivetrain: [{ x: 28, y: 60, label: "Front Axle" }, { x: 72, y: 60, label: "Rear Axle" }, { x: 50, y: 55, label: "Drive Shaft" }],
      electrical: [{ x: 28, y: 38, label: "Battery" }, { x: 50, y: 30, label: "Fuse Box" }, { x: 75, y: 38, label: "Alternator" }],
      braking:    [{ x: 22, y: 65, label: "Front Brakes" }, { x: 78, y: 65, label: "Rear Brakes" }, { x: 50, y: 50, label: "Master Cylinder" }],
      cooling:    [{ x: 25, y: 40, label: "Radiator" }, { x: 35, y: 45, label: "Water Pump" }, { x: 40, y: 52, label: "Oil Pan" }],
      body:       [{ x: 50, y: 25, label: "Roof Panel" }, { x: 20, y: 40, label: "A-Pillar" }, { x: 80, y: 40, label: "C-Pillar" }, { x: 50, y: 50, label: "Cabin" }]
    }
  },
  truck: {
    name: "2024 Ford F-150",
    type: "Pickup Truck",
    engine: "3.5L EcoBoost V6",
    hp: 400,
    transmission: "10-Speed Automatic",
    drive: "4WD",
    color: "#3a2a1a",
    systemHotspots: {
      engine:     [{ x: 28, y: 40, label: "Engine Bay" }, { x: 24, y: 55, label: "Transmission" }],
      drivetrain: [{ x: 26, y: 62, label: "Front Axle" }, { x: 74, y: 62, label: "Rear Axle" }, { x: 50, y: 58, label: "Transfer Case" }],
      electrical: [{ x: 28, y: 36, label: "Battery" }, { x: 50, y: 28, label: "Fuse Box" }, { x: 74, y: 38, label: "Alternator" }],
      braking:    [{ x: 20, y: 65, label: "Front Brakes" }, { x: 80, y: 65, label: "Rear Brakes" }, { x: 50, y: 52, label: "Master Cylinder" }],
      cooling:    [{ x: 24, y: 38, label: "Radiator" }, { x: 34, y: 45, label: "Water Pump" }, { x: 38, y: 53, label: "Oil Pan" }],
      body:       [{ x: 50, y: 22, label: "Cab Roof" }, { x: 20, y: 38, label: "A-Pillar" }, { x: 70, y: 38, label: "B-Pillar" }, { x: 85, y: 45, label: "Bed Rails" }]
    }
  },
  suv: {
    name: "2024 Jeep Wrangler",
    type: "SUV / Off-Road",
    engine: "3.6L Pentastar V6",
    hp: 285,
    transmission: "8-Speed Automatic",
    drive: "4WD",
    color: "#1a3a1a",
    systemHotspots: {
      engine:     [{ x: 30, y: 42, label: "Engine Bay" }, { x: 26, y: 54, label: "Transfer Case" }],
      drivetrain: [{ x: 26, y: 64, label: "Front Solid Axle" }, { x: 74, y: 64, label: "Rear Solid Axle" }, { x: 50, y: 58, label: "Prop Shaft" }],
      electrical: [{ x: 30, y: 36, label: "Battery" }, { x: 52, y: 28, label: "Fuse Box" }, { x: 74, y: 36, label: "Alternator" }],
      braking:    [{ x: 22, y: 66, label: "Front Brakes" }, { x: 78, y: 66, label: "Rear Brakes" }, { x: 50, y: 52, label: "Master Cylinder" }],
      cooling:    [{ x: 26, y: 40, label: "Radiator" }, { x: 36, y: 46, label: "Water Pump" }, { x: 40, y: 54, label: "Skid Plate" }],
      body:       [{ x: 50, y: 24, label: "Hard Top" }, { x: 20, y: 38, label: "A-Pillar" }, { x: 80, y: 38, label: "Roll Bar" }, { x: 50, y: 48, label: "Cabin" }]
    }
  },
  sport: {
    name: "2024 Chevrolet Corvette",
    type: "Sports Car",
    engine: "6.2L V8 LT2",
    hp: 495,
    transmission: "8-Speed DCT",
    drive: "RWD",
    color: "#3a1a1a",
    systemHotspots: {
      engine:     [{ x: 62, y: 44, label: "Mid-Engine Bay" }, { x: 55, y: 56, label: "DCT Gearbox" }],
      drivetrain: [{ x: 26, y: 64, label: "Front Suspension" }, { x: 74, y: 64, label: "Rear Axle" }, { x: 60, y: 58, label: "Diff" }],
      electrical: [{ x: 30, y: 36, label: "Battery (Frunk)" }, { x: 50, y: 28, label: "ECU" }, { x: 72, y: 42, label: "Alternator" }],
      braking:    [{ x: 22, y: 66, label: "Front Brakes" }, { x: 78, y: 66, label: "Rear Brakes" }, { x: 50, y: 50, label: "Brake-by-Wire" }],
      cooling:    [{ x: 28, y: 42, label: "Front Radiator" }, { x: 64, y: 46, label: "Engine Cooler" }, { x: 60, y: 54, label: "Dry Sump" }],
      body:       [{ x: 50, y: 24, label: "Carbon Roof" }, { x: 22, y: 40, label: "Front Splitter" }, { x: 78, y: 40, label: "Rear Diffuser" }, { x: 50, y: 48, label: "Cockpit" }]
    }
  }
};
