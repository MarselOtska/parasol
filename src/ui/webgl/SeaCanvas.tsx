import { useEffect, useRef } from 'react';
import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from 'three';
import { gsap, prefersReducedMotion } from '../motion/gsap';
import { scrollState } from '../motion/scrollState';
import fragmentShader from './sea.frag.glsl?raw';
import vertexShader from './sea.vert.glsl?raw';
import './sea.css';

/** The sea is soft by nature, so it renders below device resolution. */
const RENDER_SCALE = 0.6;

/**
 * One fixed, full-viewport WebGL canvas behind the whole page.
 * It reads scroll progress (time of day) and velocity (distortion) from
 * `scrollState` every frame, without React re-renders.
 */
export function SeaCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      canvas.hidden = true; // CSS gradient on <body> takes over.
      return;
    }

    const uniforms = {
      uTime: { value: 0 },
      uDay: { value: scrollState.progress },
      uVel: { value: 0 },
      uRes: { value: new Vector2(1, 1) },
      uPointer: { value: new Vector2(0.5, 0.5) },
    };
    const geometry = new PlaneGeometry(2, 2);
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthTest: false,
    });
    const scene = new Scene();
    scene.add(new Mesh(geometry, material));
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const reduce = prefersReducedMotion();
    const pointer = new Vector2(0.5, 0.5);
    let velocity = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5) * RENDER_SCALE;
      renderer.setPixelRatio(dpr);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      uniforms.uRes.value.set(window.innerWidth * dpr, window.innerHeight * dpr);
    };

    const frame = () => {
      uniforms.uTime.value = reduce ? 14 : (performance.now() - start) / 1000;
      uniforms.uDay.value += (scrollState.progress - uniforms.uDay.value) * (reduce ? 1 : 0.06);
      velocity += (Math.max(-1, Math.min(1, scrollState.velocity / 45)) - velocity) * 0.08;
      uniforms.uVel.value = reduce ? 0 : velocity;
      uniforms.uPointer.value.lerp(pointer, 0.06);
      renderer.render(scene, camera);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };

    resize();
    window.addEventListener('resize', resize);

    if (reduce) {
      // A still sea that only changes light as the reader scrolls.
      frame();
      window.addEventListener('scroll', frame, { passive: true });
    } else {
      window.addEventListener('pointermove', onPointer, { passive: true });
      gsap.ticker.add(frame);
    }

    return () => {
      gsap.ticker.remove(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', frame);
      window.removeEventListener('pointermove', onPointer);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="sea-canvas" aria-hidden="true" />;
}
