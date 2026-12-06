"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function NexusHeroGlobe({ statText }: { statText: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = container.clientWidth || 460;
    const height = container.clientHeight || 430;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Wireframe Nexus Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(1.55, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const sphere = new THREE.Mesh(sphereGeo, wireMat);
    group.add(sphere);

    // Glowing Chapter Nodes on Sphere Surface
    const pos = sphereGeo.attributes.position;
    const nodeGeo = new THREE.SphereGeometry(0.042, 10, 10);
    const colors = [0x8b5cf6, 0x22d3ee, 0x34d399, 0xfb923c];
    const seen = new Set<string>();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const mat = new THREE.MeshBasicMaterial({ color: colors[i % colors.length] });
      const node = new THREE.Mesh(nodeGeo, mat);
      node.position.set(x, y, z);
      group.add(node);
    }

    // Outer Orbital Ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.014, 12, 80);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.45 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.4;
    group.add(ring);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6;
    };
    container.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 430;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = () => {
      if (!prefersReduced) {
        group.rotation.y += 0.0038;
        group.rotation.x += (pointerY - group.rotation.x) * 0.04;
        group.rotation.z += (pointerX - group.rotation.z) * 0.02;
        ring.rotation.z -= 0.004;
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="relative h-[430px] overflow-hidden rounded-3xl border border-[var(--border-hairline)] shadow-2xl"
      style={{
        background: "linear-gradient(145deg, rgba(7,7,12,0.95), rgba(18,16,36,0.92)), url('/brand/banner.jpg') center/cover no-repeat",
      }}
    >
      <div ref={mountRef} className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing" />

      <div className="pointer-events-none absolute right-4 top-4 rotate-2 rounded-xl border border-white/15 bg-black/70 px-3.5 py-2 font-mono text-xs text-slate-100 backdrop-blur-md">
        ✦ 45+ Campus Chapters
      </div>

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/75 px-4 py-3 text-white backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            Interactive 3D Youth Nexus
          </div>
          <div className="font-display text-sm font-bold sm:text-base">{statText}</div>
        </div>
        <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          120+ Showcases
        </span>
      </div>
    </div>
  );
}
