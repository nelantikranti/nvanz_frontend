// ONE place to register every elevator type.
// To add a new one:
//   1) put the .glb in public/models/ and the .dxf in public/cad/
//   2) add an entry to DIAGRAMS in ElevatorDxfDiagram.jsx
//   3) add an entry here
// The dropdown updates automatically.
export const ELEVATOR_TYPES = {
  mrl: {
    label: "MRL Elevator",
    model: "/models/MRL.glb",
    diagram: "mrl", // key in DIAGRAMS
  },
  traction: {
    label: "Traction Elevator",
    model: "/models/traction elevator.glb",
    diagram: "traction",
  },
  hydraulic: {
    label: "Hydraulic Elevator",
    model: "/models/hydraulic elevator.glb",
    diagram: "hydraulic",
  },
  circular: {
    label: "Circular Panoramic Elevator",
    model: "/models/circular panoramic elevator.glb", // check the exact file name
    diagram: "circular",
  },
  panorama: {
    label: "Panorama Elevator",
    model: "/models/panorama elevator.glb",
    diagram: "panorama", // was "circular" by mistake
  },
};

export const DEFAULT_ELEVATOR_TYPE = "mrl";