import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import SocialLinks from "./SocialLinks";

function Sculpture() {
  const group = useRef();
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.32, 3), []);
  const edges = useMemo(() => new THREE.WireframeGeometry(geometry), [geometry]);
  useFrame((state, delta) => {
    if (!group.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) group.current.rotation.y += delta * 0.12;
    group.current.rotation.x += (0.22 + (reduced ? 0 : state.pointer.y * 0.15) - group.current.rotation.x) * 0.04;
  });
  return (
    <group rotation={[0, 0, -0.18]}>
      <group ref={group} rotation={[0.22, 0, 0]}>
        <mesh geometry={geometry}>
          <meshStandardMaterial color="#122f53" metalness={0.65} roughness={0.32} flatShading />
        </mesh>
        <lineSegments geometry={edges} scale={1.003}>
          <lineBasicMaterial color="#62dce8" transparent opacity={0.65} />
        </lineSegments>
      </group>
      <mesh rotation={[1.15, 0.25, 0.3]}>
        <torusGeometry args={[1.75, 0.012, 8, 160]} />
        <meshBasicMaterial color="#a88bff" />
      </mesh>
      <mesh rotation={[0.55, -0.55, -0.35]}>
        <torusGeometry args={[1.62, 0.008, 8, 160]} />
        <meshBasicMaterial color="#65e4ed" />
      </mesh>
      <mesh position={[1.48, 0.58, 0.58]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshBasicMaterial color="#b69cff" />
      </mesh>
    </group>
  );
}

const Hero = () => (
  <section className="hero-shell" id="home">
    <div className="hero-copy">
      <div className="eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPMENT PORTFOLIO</div>
      <h1>Akash<br /><span>Nagarajan.</span></h1>
      <p className="hero-description">I build thoughtful digital experiences with a focus on full-stack development and creative technology.</p>
      <div className="hero-actions">
        <a className="primary-button" href="#projects">Explore projects <span aria-hidden="true">↗</span></a>
        <a className="secondary-button" href="#contact">Get in touch <span aria-hidden="true">→</span></a>
      </div>
      <SocialLinks />
    </div>
    <div className="hero-art" aria-label="Rotating three-dimensional network globe">
      <div className="art-grid" />
      <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
      <div className="art-corner corner-tl" /><div className="art-corner corner-br" />
      <div className="art-canvas">
        <Canvas camera={{ position: [0, 0, 6.8], fov: 40 }} dpr={[1, 1.5]} fallback={<div className="art-fallback">◈</div>}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[3, 4, 5]} intensity={2.4} />
          <pointLight position={[-3, -2, 3]} color="#966aff" intensity={9} />
          <Suspense fallback={null}><Sculpture /></Suspense>
        </Canvas>
      </div>
      <div className="art-caption"><span>FIG. 01</span><span>NETWORK GLOBE</span></div>
    </div>
    <div className="hero-foot"><span>PORTFOLIO / {new Date().getFullYear()}</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
  </section>
);

export default Hero;
