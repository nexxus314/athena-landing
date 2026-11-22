"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

// Retro sun: yellow→pink gradient, lower half sliced by bands that drift downward.
const sunFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv - 0.5;
    float d = length(p);
    if (d > 0.5) discard;
    vec3 col = mix(vec3(1.0, 0.24, 0.55), vec3(1.0, 0.86, 0.42), smoothstep(0.1, 0.95, vUv.y));
    if (vUv.y < 0.55) {
      float band = fract(vUv.y * 14.0 + uTime * 0.18);
      if (band < (0.55 - vUv.y) * 1.5) discard;
    }
    float edge = smoothstep(0.5, 0.49, d);
    gl_FragColor = vec4(col, edge);
  }
`;

// Soft additive halo behind the sun.
const glowFragment = /* glsl */ `
  varying vec2 vUv;
  void main() {
    float a = smoothstep(0.5, 0.0, length(vUv - 0.5));
    gl_FragColor = vec4(vec3(1.0, 0.35, 0.55) * a * 0.55, a * 0.55);
  }
`;

// Glowing grid floor scrolling toward the camera, hazing into the horizon.
const floorFragment = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorld;
  void main() {
    vec2 c = vec2(vWorld.x, vWorld.z + uTime * 2.2) / 2.0;
    vec2 g = abs(fract(c - 0.5) - 0.5) / fwidth(c);
    float line = 1.0 - min(min(g.x, g.y), 1.0);
    float near = smoothstep(-70.0, 0.0, vWorld.z);
    vec3 lineCol = mix(vec3(0.18, 0.88, 0.9), vec3(1.0, 0.25, 0.6), near);
    vec3 base = vec3(0.04, 0.02, 0.08);
    vec3 col = base + lineCol * line * (0.35 + 0.65 * near);
    col = mix(col, vec3(0.45, 0.1, 0.32), pow(1.0 - near, 4.0) * 0.85);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function SunsetScene({ className }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 1, 8);

    const uniforms = { uTime: { value: 0 } };

    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 26),
      new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: glowFragment, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    glow.position.set(0, 3, -32);

    const sun = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: sunFragment, uniforms, transparent: true })
    );
    sun.position.set(0, 3, -30);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: floorFragment, uniforms })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.2;

    scene.add(glow, sun, floor);

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    const render = () => {
      uniforms.uTime.value = performance.now() / 1000;
      camera.position.x += (mouse.x * 0.8 - camera.position.x) * 0.03;
      camera.position.y += (1 - mouse.y * 0.3 - camera.position.y) * 0.03;
      camera.lookAt(0, 1.6, -30);
      renderer.render(scene, camera);
    };

    if (reduceMotion) render();
    else renderer.setAnimationLoop(render);

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
