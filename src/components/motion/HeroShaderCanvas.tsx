import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PARTICLE_COUNT = 220;

export function HeroShaderCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL (SwiftShader / llvmpipe) to cap pixel ratio & pace frames cleanly
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / Math.max(1, height), 0.1, 100);
    camera.position.set(0, 0.8, 7.5);

    // Undulating shader ribbon plane representing continuous data/security surface
    const planeGeo = new THREE.PlaneGeometry(18, 9, 44, 22);
    const ribbonMat = new THREE.ShaderMaterial({
      transparent: true,
      wireframe: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uColorA: { value: new THREE.Color('#5B8DEF') },
        uColorB: { value: new THREE.Color('#22B8A6') },
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying float vHeight;
        void main() {
          vec3 pos = position;
          float wave = sin(pos.x * 0.45 + uTime * 0.7) * 0.38
                     + cos(pos.y * 0.6 + uTime * 0.5) * 0.28;
          float dist = length(pos.xy - uMouse * vec2(5.0, 2.5));
          float ripple = exp(-dist * 0.45) * 0.65;
          pos.z += wave + ripple;
          vHeight = pos.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying float vHeight;
        void main() {
          float mixVal = clamp((vHeight + 0.7) * 0.65, 0.0, 1.0);
          vec3 col = mix(uColorA, uColorB, mixVal);
          gl_FragColor = vec4(col, 0.16 + mixVal * 0.14);
        }
      `,
    });
    const ribbonMesh = new THREE.Mesh(planeGeo, ribbonMat);
    ribbonMesh.rotation.x = -Math.PI * 0.36;
    ribbonMesh.position.set(0, -1.6, -1.2);
    scene.add(ribbonMesh);

    // Interactive floating particle constellation
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const cobalt = new THREE.Color('#5B8DEF');
    const teal = new THREE.Color('#22B8A6');
    const titanium = new THREE.Color('#E2E8F5');
    const _col = new THREE.Color();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const seed = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = seed - Math.floor(seed);
      const r2 = ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1;
      const r3 = ((Math.sin(i * 39.425) * 43758.5453) % 1 + 1) % 1;

      positions[i * 3] = (r1 - 0.5) * 15;
      positions[i * 3 + 1] = (r2 - 0.5) * 7.5;
      positions[i * 3 + 2] = (r3 - 0.5) * 5;

      _col.copy(i % 5 === 0 ? teal : i % 3 === 0 ? titanium : cobalt);
      colors[i * 3] = _col.r;
      colors[i * 3 + 1] = _col.g;
      colors[i * 3 + 2] = _col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isSoftwareGl ? 0.065 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      mouseTarget.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      mouseTarget.y = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let prevMs = startMs;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 8);
    };

    const tick = () => {
      if (disposed) return;
      const nowMs = performance.now();
      const delta = Math.min((nowMs - prevMs) / 1000, 0.05);
      prevMs = nowMs;
      const elapsed = (nowMs - startMs) / 1000;

      mouseCurrent.x = THREE.MathUtils.damp(mouseCurrent.x, mouseTarget.x, 4, delta);
      mouseCurrent.y = THREE.MathUtils.damp(mouseCurrent.y, mouseTarget.y, 4, delta);

      ribbonMat.uniforms.uTime.value = elapsed;
      ribbonMat.uniforms.uMouse.value.set(mouseCurrent.x, mouseCurrent.y);

      particles.rotation.y = elapsed * 0.035 + mouseCurrent.x * 0.09;
      particles.rotation.x = mouseCurrent.y * 0.05;

      camera.position.x = mouseCurrent.x * 0.35;
      camera.position.y = 0.8 + mouseCurrent.y * 0.2;
      camera.lookAt(0, -0.35, 0);

      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      planeGeo.dispose();
      ribbonMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="hero-webgl-canvas"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-85"
      aria-hidden="true"
    />
  );
}
