import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

export function FloatingPathsBackground({
	position,
	children,
	className = "",
}) {
	const shouldReduceMotion = useReducedMotion();
	const [pathColors] = useState(() =>
		Array.from({ length: 36 }, () =>
			Math.random() < 0.5 ? "text-astra-blue" : "text-[#ff8400]",
		),
	);
	const paths = Array.from({ length: 36 }, (_, i) => ({
		id: i,
		d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
			380 - i * 5 * position
		} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
			152 - i * 5 * position
		} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
			860 - i * 5 * position
		} ${565 - i * 6} ${1000 - i * 5 * position} ${670 - i * 6}`,
		color: pathColors[i],
		width: 0.65 + i * 0.033,
	}));

	return (
		<div className={["w-full relative", className].filter(Boolean).join(" ")}>
			<div className="absolute inset-0 pointer-events-none">
				<svg
					className="h-full w-full"
					viewBox="0 -55 696 585"
					preserveAspectRatio="none"
					fill="none"
					aria-hidden="true"
				>
					{paths.map((path) => (
						<motion.path
							key={path.id}
							className={path.color}
							d={path.d}
							stroke="currentColor"
							strokeWidth={path.width}
							strokeOpacity={0.1 + path.id * 0.03}
							initial={shouldReduceMotion ? false : { pathLength: 0.3, opacity: 0.3 }}
							animate={shouldReduceMotion ? { pathLength: 1, pathOffset: 0, opacity: 0.4 } : {
								pathLength: 1,
								opacity: [0.6, 0.5, 0.3],
								pathOffset: [0, 1, 0],
							}}
							transition={shouldReduceMotion ? { duration: 0 } : {
								duration: 20 + Math.random() * 10,
								repeat: Number.POSITIVE_INFINITY,
								ease: "linear",
							}}
						/>
					))}
				</svg>
			</div>
			{children}
		</div>
	);
}

// // --- Demo ---
// import { FloatingPathsBackground } from "@/components/ui/floating-paths";

// export default function FloatingPathsBackgroundExample() {
//   return (
//     <FloatingPathsBackground
//       className="aspect-16/9 flex items-center justify-center"
//       position={-1}
//     >
//     </FloatingPathsBackground>
//   );
// }
