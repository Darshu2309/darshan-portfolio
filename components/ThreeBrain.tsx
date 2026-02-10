import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBrain: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene Setup
    const scene = new THREE.Scene();
    // Transparent background
    scene.background = null; 

    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    camera.position.z = 2.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Particles - Brain Shape Simulation (Sphere for simplicity with noise)
    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 1200;
    
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x06b6d4); // Cyan
    const color2 = new THREE.Color(0x8b5cf6); // Violet

    for (let i = 0; i < particleCount; i++) {
      // Spherical distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 1.2 + (Math.random() * 0.1); // Radius with slight variation

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Mix colors based on position
      const mixedColor = color1.clone().lerp(color2, (y + 1.2) / 2.4);
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.8,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Connections (Lines)
    // We create a separate geometry for lines that connect close particles
    // For performance, we'll just draw a few static lines or a wireframe sphere overlay
    const wireframeGeometry = new THREE.IcosahedronGeometry(1.2, 1);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
        color: 0x4c1d95, // Deep purple
        wireframe: true,
        transparent: true,
        opacity: 0.1
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    scene.add(wireframeMesh);


    // Animation Loop
    let frameId: number;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      // Rotate
      particlesMesh.rotation.y += 0.002;
      particlesMesh.rotation.x += 0.001;
      wireframeMesh.rotation.y += 0.002;
      wireframeMesh.rotation.x += 0.001;

      // Gentle wave effect on particles
      const positions = particlesGeometry.attributes.position.array as Float32Array;
      const time = Date.now() * 0.001;
      
      for(let i=0; i<particleCount; i++) {
          // Simple breathing effect
          // This is expensive in JS loop, but okay for 1200 particles
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!mountRef.current) return;
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      wireframeGeometry.dispose();
      wireframeMaterial.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full absolute inset-0 z-0 opacity-60" />;
};

export default ThreeBrain;
