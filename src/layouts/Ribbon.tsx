import { useEffect, useRef } from 'react';
import { useStill } from '../hooks/useStill';

const SEGMENTS = 180;
/** The foreground copy is checked against the page at every ninth segment */
const PROBE = 9;
const TURN = Math.PI * 2;
/** Left-to-right cycles per screen of scrolling */
const PACE = 0.19;
/** Anything the foreground copy must never cover */
const CONTENT = 'h1, h2, h3, p, a, button, img, form, ul, ol';

type Color = [number, number, number];
const shadow: Color = [26, 29, 44];
const silver: Color = [176, 179, 196];
const violet: Color = [122, 108, 172];

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));
const shade = (from: Color, to: Color, amount: number) => from.map((value, index) => value + (to[index] - value) * amount) as Color;
const rgb = (color: Color) => `rgb(${color.map(Math.round).join(' ')})`;

/** What the ribbon is doing now. `head` and `tail` are cycles travelled; the tail arrives later, which bends the strip as it moves. */
interface Pose {
  head: number;
  tail: number;
  /** Overall page progress, 0 to 1 */
  fall: number;
}

/** A strip twisted along a curved spine. It depends only on the pose, so scrolling up plays it backwards. */
function shape(width: number, height: number, { head, tail, fall }: Pose) {
  const length = Math.min(height * 1.25, width * 2.6);
  const thickness = Math.min(width * 0.034, height * 0.027);
  const centerY = height * (0.42 + 0.16 * fall);

  const spine = Array.from({ length: SEGMENTS + 1 }, (_, index) => {
    const t = index / SEGMENTS;
    const phase = TURN * (tail + (head - tail) * t);
    // Upright screens lean less, or the strip would swing out of view
    const lean = 0.62 * Math.min(1, width / height + 0.1) * Math.sin(phase + 0.6);
    const along = (t - 0.5) * length;
    const across = length * 0.12 * Math.sin(TURN * 1.1 * t + phase);
    const depth = Math.sin(TURN * 0.8 * t + phase * 0.8);
    const scale = 1 / (1 - 0.34 * depth);
    return {
      x: width * (0.5 - 0.38 * Math.cos(phase)) + (across * Math.cos(lean) - along * Math.sin(lean)) * scale,
      y: centerY + (across * Math.sin(lean) + along * Math.cos(lean)) * scale,
      depth,
      scale,
      twist: TURN * 1.25 * t + phase * 1.25,
    };
  });

  return spine.map((point, index) => {
    const before = spine[Math.max(0, index - 1)];
    const after = spine[Math.min(SEGMENTS, index + 1)];
    const run = Math.hypot(after.x - before.x, after.y - before.y) || 1;
    const size = thickness * point.scale * Math.sin((Math.PI * index) / SEGMENTS) ** 0.5;
    const half = size * Math.cos(point.twist);
    const dx = (-(after.y - before.y) / run) * half;
    const dy = ((after.x - before.x) / run) * half;
    // Turned edge-on, the strip still shows how thick it is
    const edge = 1 + size * 0.14 * Math.abs(Math.sin(point.twist));
    return { ...point, edge, left: [point.x + dx, point.y + dy], right: [point.x - dx, point.y - dy] };
  });
}

/** Paints the strip. With `alphas` only those parts are drawn, slightly brighter: the foreground copy. */
function paint(context: CanvasRenderingContext2D, strip: ReturnType<typeof shape>, alphas?: Float32Array) {
  context.clearRect(0, 0, context.canvas.width, context.canvas.height);
  for (let index = 0; index < SEGMENTS; index++) {
    const alpha = alphas ? alphas[index] : 1;
    if (alpha < 0.01) continue;
    const { left, right, twist, depth, edge } = strip[index];
    const next = strip[index + 1];
    // Silver on the front, violet on the back, crossing over where the strip is edge-on
    const metal = shade(violet, silver, 0.5 + 0.5 * Math.tanh(Math.cos(twist) * 4));
    const sheen = 0.5 + 0.5 * Math.cos(twist * 2 - 0.9);
    const light = (alphas ? 0.92 : 0.8) + 0.16 * depth;
    const color = context.createLinearGradient(left[0], left[1], right[0], right[1]);
    const crest = 0.22 + 0.42 * sheen;
    color.addColorStop(0, rgb(shade(shadow, metal, (0.42 + 0.25 * sheen) * light)));
    color.addColorStop(crest - 0.14, rgb(shade(shadow, metal, (0.3 + 0.3 * sheen) * light)));
    color.addColorStop(crest, rgb(shade(shadow, metal, (0.42 + 0.58 * sheen ** 2) * light)));
    color.addColorStop(crest + 0.2, rgb(shade(shadow, metal, (0.24 + 0.24 * sheen) * light)));
    color.addColorStop(1, rgb(shade(shadow, metal, 0.1)));
    context.globalAlpha = alpha;
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(left[0], left[1]);
    context.lineTo(next.left[0], next.left[1]);
    context.lineTo(next.right[0], next.right[1]);
    context.lineTo(right[0], right[1]);
    context.closePath();
    context.fill();
    // Closes the seams between neighbours and draws the thickness
    if (alpha > 0.99) {
      context.strokeStyle = color;
      context.lineWidth = edge;
      context.stroke();
    }
  }
}

/**
 * One ribbon for the whole site, behind the content. Where it swings towards the viewer over empty space, a brighter copy
 * fades in above the page (wide screens only). Drawing stops as soon as the page and the ribbon are at rest.
 */
export function Ribbon() {
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);
  const still = useStill();

  useEffect(() => {
    const back = backRef.current?.getContext('2d');
    const front = frontRef.current?.getContext('2d');
    if (!back || !front) return;

    const wide = window.matchMedia('(min-width: 1024px)');
    const alphas = new Float32Array(SEGMENTS + 1);
    const goals = new Float32Array(SEGMENTS + 1);
    let pose: Pose | null = null;
    let ratio = 1;
    let frame = 0;
    let last = 0;

    const target = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      return { turns: (window.scrollY / window.innerHeight) * PACE, fall: room > 0 ? window.scrollY / room : 0 };
    };

    /** The foreground copy may show only on near segments, fading out well before the closest content */
    const findEmptySpace = (strip: ReturnType<typeof shape>) => {
      const reach = SEGMENTS * 0.14;
      const blocked: number[] = [0, SEGMENTS];
      for (let index = 0; index <= SEGMENTS; index += PROBE) {
        const { x, y, depth, scale } = strip[index];
        if (depth < 0) continue;
        const margin = 34 * scale;
        const covers = [-margin, 0, margin].some((offset) => document.elementFromPoint(x / ratio + offset, y / ratio + offset)?.closest(CONTENT));
        if (covers) blocked.push(index);
      }
      for (let index = 0; index <= SEGMENTS; index++) {
        const distance = Math.min(...blocked.map((at) => Math.abs(at - index))) - PROBE;
        goals[index] = Math.max(0, Math.min(1, distance / reach)) * Math.max(0, Math.min(1, strip[index].depth * 3));
      }
    };

    const tick = (now: number) => {
      const seconds = Math.min(now - last, 50) / 1000;
      last = now;
      const { turns, fall } = target();
      pose ??= { head: turns, tail: turns, fall };
      // Eases towards its goal, never faster than `speed`, so jumping to another page or section glides instead of snapping
      const ease = (from: number, to: number, time: number, speed: number) => from + clamp((to - from) * (1 - Math.exp(-seconds / time)), speed * seconds);
      pose.head = ease(pose.head, turns, 0.2, 0.8);
      pose.tail = pose.head + clamp(ease(pose.tail, pose.head, 0.32, 0.8) - pose.head, 0.09);
      pose.fall = ease(pose.fall, fall, 0.3, 0.6);

      const strip = shape(back.canvas.width, back.canvas.height, pose);
      paint(back, strip);

      let fading = false;
      if (wide.matches) {
        findEmptySpace(strip);
        for (let index = 0; index <= SEGMENTS; index++) {
          const gap = goals[index] - alphas[index];
          alphas[index] += gap * (1 - Math.exp(-seconds / (gap < 0 ? 0.07 : 0.3)));
          if (Math.abs(gap) > 0.01) fading = true;
        }
        paint(front, strip, alphas);
      }

      const settled = Math.abs(turns - pose.tail) < 0.0002 && Math.abs(fall - pose.fall) < 0.0005;
      frame = settled && !fading ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (still || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio, 1.5);
      for (const { canvas } of [back, front]) {
        canvas.width = canvas.clientWidth * ratio;
        canvas.height = canvas.clientHeight * ratio;
      }
      if (still) paint(back, shape(back.canvas.width, back.canvas.height, { head: 0.08, tail: 0.08, fall: 0 }));
      else wake();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(back.canvas);
    window.addEventListener('scroll', wake, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', wake);
    };
  }, [still]);

  return (
    <>
      <canvas ref={backRef} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full opacity-80" />
      <canvas ref={frontRef} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-40 h-lvh w-full opacity-90 max-lg:hidden" />
    </>
  );
}
