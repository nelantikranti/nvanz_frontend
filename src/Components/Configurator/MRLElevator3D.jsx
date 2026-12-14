
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Center, Environment } from "@react-three/drei";

const ElevatorModel = () => {
  const { scene } = useGLTF("/models/hydraulic elevator.glb");

  return (
    <Center>
      <primitive object={scene} scale={1} />
    </Center>
  );
};

const Elevator3D = () => {
  return (
    <div className="h-[100%] bg-[#141210] rounded-xl overflow-hidden">
      <Canvas
        camera={{
          position: [4, 3, 5],
          fov: 45,
        }}
        shadows
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.5} />

          <directionalLight
            position={[5, 8, 5]}
            intensity={2}
            castShadow
          />

          <Environment preset="city" />

          <ElevatorModel />

          <OrbitControls
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            autoRotate={false}
            minDistance={2}
            maxDistance={12}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Elevator3D;
