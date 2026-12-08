

export const DEFAULT_SIZE = {
  length: 1200,
  breadth: 1000,
  capacity: 450,
  pit: 1200,
  cabinHeight: 2200,
  floorHeight: 3000,
  overhead: 3600,
};

export const FLOORS = [
  { floor: "G+ 1", stops: 2, to: "1" },
  { floor: "G+ 2", stops: 3, to: "2" },
  { floor: "G+ 3", stops: 4, to: "3" },
];

export const SLIDERS = [
  { key: "length",      label: "Length",          unit: "mm", min: 800,  max: 2000, step: 50,  hint: "Depth, front to back" },
  { key: "breadth",     label: "Breadth",         unit: "mm", min: 700,  max: 1800, step: 50,  hint: "Width, side to side" },
  { key: "capacity",    label: "Load capacity",   unit: "kg", min: 250,  max: 1050, step: 25,  hint: "Weight the lift can carry" },
  { key: "pit",         label: "Pit depth",       unit: "mm", min: 300,  max: 1500, step: 50,  hint: "Maximum 1500 mm" },
  { key: "cabinHeight", label: "Cabin height",    unit: "mm", min: 2000, max: 2600, step: 50,  hint: "Interior height" },
  { key: "floorHeight", label: "Floor height",    unit: "mm", min: 2400, max: 5000, step: 100, hint: "Floor to floor" },
  { key: "overhead",    label: "Overhead height", unit: "mm", min: 3000, max: 4500, step: 100, hint: "Top floor level to shaft roof" },
];