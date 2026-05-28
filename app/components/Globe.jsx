"use client";
import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  PerspectiveCamera,
  Float,
} from "@react-three/drei";
import * as THREE from "three";

const TEXTURES = {
  day: "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg",
  night:
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_lights_2048.png",
  clouds:
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png",
  specular:
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg",
  normal:
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg",
};

const Earth = () => {
  const earthRef = useRef();
  const cloudsRef = useRef();

  const [dayMap, nightMap, cloudMap, specularMap, normalMap] = useLoader(
    THREE.TextureLoader,
    [
      TEXTURES.day,
      TEXTURES.night,
      TEXTURES.clouds,
      TEXTURES.specular,
      TEXTURES.normal,
    ],
  );

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (earthRef.current) {
      earthRef.current.rotation.y = time * 0.05;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = time * 0.06;
    }
  });

  return (
    <group rotation={[Math.PI * (23.5 / 180), 0, 0]}>
      <mesh ref={earthRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhongMaterial
          map={dayMap}
          normalMap={normalMap}
          specularMap={specularMap}
          specular={new THREE.Color("grey")}
          shininess={10}
        />
      </mesh>

      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.02, 64, 64]} />
        <meshPhongMaterial
          map={cloudMap}
          transparent
          opacity={0.9}
          depthWrite={false}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[2.001, 64, 64]} />
        <meshBasicMaterial
          map={nightMap}
          transparent
          blending={THREE.AdditiveBlending}
          opacity={0.3}
        />
      </mesh>
    </group>
  );
};

const Globe = () => {
  return (
    <div className="w-full h-full min-h-[400px] cursor-grab active:cursor-grabbing relative">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <React.Suspense fallback={null}>
          <ambientLight intensity={1} />

          <directionalLight
            position={[5, 3, 5]}
            intensity={2}
            color="#ffffff"
          />

          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <Earth />
          </Float>

          <OrbitControls
            enableZoom={false}
            autoRotate={false}
            enableDamping
            dampingFactor={0.05}
            rotateSpeed={0.5}
          />
        </React.Suspense>
      </Canvas>
    </div>
  );
};

export default Globe;
