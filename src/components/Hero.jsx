import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Sculpture() {
  const group = useRef();
  const geometry = useMemo(() => {
    const shape = new THREE.TorusKnotGeometry(1.08, 0.31, 180, 24, 2, 3);
    const positions = shape.attributes.position;
    const colors = [];
    const cyan = new THREE.Color("#61e5f0");
    const violet = new THREE.Color("#9270ff");
    for (let i = 0; i < positions.count; i++) {
      const mix = THREE.MathUtils.clamp((positions.getY(i) + 1.6) / 3.2, 0, 1);
      const color = violet.clone().lerp(cyan, mix);
      colors.push(color.r, color.g, color.b);
    }
    shape.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return shape;
  }, []);
  useFrame((state, delta) => {
    if (!group.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) group.current.rotation.y += delta * 0.16;
    group.current.rotation.x += (0.22 + state.pointer.y * 0.2 - group.current.rotation.x) * 0.04;
    group.current.rotation.z += (-0.25 + state.pointer.x * 0.15 - group.current.rotation.z) * 0.04;
  });
  return (
    <group ref={group} rotation={[0.22, 0, -0.25]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial vertexColors metalness={0.5} roughness={0.28} />
      </mesh>
      <mesh geometry={geometry} scale={1.002}>
        <meshBasicMaterial color="#b7dfff" wireframe transparent opacity={0.16} />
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
    </div>
    <div className="hero-art" aria-label="Animated three-dimensional abstract sculpture">
      <div className="art-grid" />
      <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
      <div className="art-corner corner-tl" /><div className="art-corner corner-br" />
      <div className="art-canvas">
        <Canvas camera={{ position: [0, 0, 6.8], fov: 40 }} dpr={[1, 1.5]} fallback={<div className="art-fallback">◈</div>}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[3, 4, 5]} intensity={2.4} />
          <pointLight position={[-3, -2, 3]} color="#966aff" intensity={9} />
          <Suspense fallback={null}><Sculpture /></Suspense>
        </Canvas>
      </div>
      <div className="art-caption"><span>FIG. 01</span><span>INTERACTIVE FORM</span></div>
    </div>
    <div className="hero-foot"><span>PORTFOLIO / {new Date().getFullYear()}</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
  </section>
);

export default Hero;
