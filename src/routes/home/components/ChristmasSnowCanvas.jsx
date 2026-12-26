import { useEffect, useRef } from "react";

import useReducedMotion from "./earth/useReducedMotion";

const REFERENCE_AREA = 1280 * 720;
const REFERENCE_FLAKE_COUNT = 54;
const MIN_FLAKE_COUNT = 26;
const MAX_FLAKE_COUNT = 74;
const TWO_PI = Math.PI * 2;
const MAX_FRAME_DELTA_MS = 50;

// Paleta AD ASTRA: crema (#FEFFEE), azul claro (#B9BEFF) y blanco frío sutil
const SNOW_TINTS = [
	[254, 255, 238],
	[254, 255, 238],
	[242, 245, 255],
	[185, 190, 255],
];

function getFlakeCount(width, height) {
	const scaledCount = Math.round(
		REFERENCE_FLAKE_COUNT * Math.sqrt((width * height) / REFERENCE_AREA),
	);

	return Math.min(MAX_FLAKE_COUNT, Math.max(MIN_FLAKE_COUNT, scaledCount));
}

function createSnowflakeSprite([red, green, blue]) {
	const sprite = document.createElement("canvas");
	const size = 24;
	const center = size / 2;
	const context = sprite.getContext("2d");

	sprite.width = size;
	sprite.height = size;

	if (!context) return sprite;

	const glow = context.createRadialGradient(
		center,
		center,
		0,
		center,
		center,
		center,
	);
	glow.addColorStop(0, `rgba(${red}, ${green}, ${blue}, 1)`);
	glow.addColorStop(0.35, `rgba(${red}, ${green}, ${blue}, 0.85)`);
	glow.addColorStop(0.7, `rgba(${red}, ${green}, ${blue}, 0.28)`);
	glow.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);

	context.fillStyle = glow;
	context.fillRect(0, 0, size, size);

	return sprite;
}

function createFlake(width, height, sprites, initialSpread = true) {
	const depthRoll = Math.random();
	// 3 capas de profundidad: fondo sutil, plano medio y pocos copos en primer plano
	const layer = depthRoll < 0.48 ? 0 : depthRoll < 0.84 ? 1 : 2;

	const radius =
		layer === 0
			? 1.4 + Math.random() * 1.0
			: layer === 1
				? 2.2 + Math.random() * 1.3
				: 3.3 + Math.random() * 1.5;

	const speedY =
		layer === 0
			? 18 + Math.random() * 12
			: layer === 1
				? 30 + Math.random() * 16
				: 44 + Math.random() * 18;

	const opacity =
		layer === 0
			? 0.28 + Math.random() * 0.18
			: layer === 1
				? 0.48 + Math.random() * 0.2
				: 0.65 + Math.random() * 0.2;

	const sprite = sprites[Math.floor(Math.random() * sprites.length)];

	return {
		x: Math.random() * width,
		y: initialSpread ? Math.random() * height : -radius * 3,
		size: radius * 3.2,
		speedY,
		driftAmplitude: 8 + layer * 6 + Math.random() * 10,
		driftSpeed: 0.45 + Math.random() * 0.55,
		driftPhase: Math.random() * TWO_PI,
		baseWind: (Math.random() - 0.35) * 8,
		opacity,
		sprite,
	};
}

function createSnowSystem(canvas) {
	const bounds = canvas.getBoundingClientRect();
	const width = Math.round(bounds.width);
	const height = Math.round(bounds.height);

	if (!width || !height) return null;

	const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
	const nextCanvasWidth = Math.round(width * pixelRatio);
	const nextCanvasHeight = Math.round(height * pixelRatio);

	if (canvas.width !== nextCanvasWidth) canvas.width = nextCanvasWidth;
	if (canvas.height !== nextCanvasHeight) canvas.height = nextCanvasHeight;

	const context = canvas.getContext("2d");
	if (!context) return null;

	context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

	const sprites = SNOW_TINTS.map(createSnowflakeSprite);
	const count = getFlakeCount(width, height);
	const flakes = Array.from({ length: count }, () =>
		createFlake(width, height, sprites, true),
	);

	return { context, flakes, height, sprites, width };
}

function paintSnow(system, elapsedSec, deltaSec) {
	const { context, flakes, height, width } = system;

	context.clearRect(0, 0, width, height);

	for (let index = 0; index < flakes.length; index += 1) {
		const flake = flakes[index];

		if (deltaSec > 0) {
			flake.y += flake.speedY * deltaSec;
			flake.x +=
				(flake.baseWind +
					Math.cos(elapsedSec * flake.driftSpeed + flake.driftPhase) *
						flake.driftAmplitude) *
				deltaSec;

			if (flake.y - flake.size > height) {
				flake.y = -flake.size;
				flake.x = Math.random() * width;
			} else if (flake.x < -flake.size) {
				flake.x = width + flake.size;
			} else if (flake.x > width + flake.size) {
				flake.x = -flake.size;
			}
		}

		const offset = flake.size / 2;
		context.globalAlpha = flake.opacity;
		context.drawImage(
			flake.sprite,
			flake.x - offset,
			flake.y - offset,
			flake.size,
			flake.size,
		);
	}

	context.globalAlpha = 1;
}

/**
 * Efecto de nieve navideña en canvas 2D optimizado para la portada.
 * Utiliza sprites precalculados en la paleta de marca y respeta prefers-reduced-motion.
 */
export default function ChristmasSnowCanvas() {
	const canvasRef = useRef(null);
	const reducedMotion = useReducedMotion();

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return undefined;

		let animationFrame;
		let system;
		let startTime = performance.now();
		let lastFrameTime = startTime;

		const setup = () => {
			system = createSnowSystem(canvas);
			startTime = performance.now();
			lastFrameTime = startTime;

			if (system) {
				paintSnow(system, 0, 0);
			}
		};

		const animate = (timestamp) => {
			if (system) {
				const deltaMs = Math.min(
					timestamp - lastFrameTime,
					MAX_FRAME_DELTA_MS,
				);
				const elapsedSec = (timestamp - startTime) / 1000;
				paintSnow(system, elapsedSec, deltaMs / 1000);
				lastFrameTime = timestamp;
			}

			animationFrame = window.requestAnimationFrame(animate);
		};

		setup();

		if (!reducedMotion) {
			animationFrame = window.requestAnimationFrame(animate);
		}

		const observer = new ResizeObserver(setup);
		observer.observe(canvas);

		return () => {
			observer.disconnect();
			if (animationFrame) window.cancelAnimationFrame(animationFrame);
		};
	}, [reducedMotion]);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden="true"
			className="pointer-events-none absolute inset-0 z-5 h-full w-full"
		/>
	);
}
