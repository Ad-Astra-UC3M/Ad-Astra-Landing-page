import { CoverflowCarousel } from "../../components/ui/CoverflowCarousel";
import { FloatingPathsBackground } from "../../components/ui/FloatingPathsBackground";
import { SLIDES, TEAMS } from "./teamData";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TeamCarrusel({ slides = SLIDES }) {
    const [selectedDepartment, setSelectedDepartment] = useState(TEAMS[0]);
    const shuffledSlides = useMemo(() => {
        const shuffled = [...slides];
        for (let index = shuffled.length - 1; index > 0; index -= 1) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
        }
        return shuffled;
    }, [slides]);

    const filteredSlides = selectedDepartment.key === "all-teams"
        ? shuffledSlides
        : slides.filter((slide) => slide.department === selectedDepartment.key);

    return (
        <section aria-label="Galería del equipo" className="relative isolate">
            <FloatingPathsBackground
                position={-1}
                className="pointer-events-none absolute! inset-x-0 top-12 -z-10 h-[clamp(19rem,58vw,36rem)] opacity-70"
            />
            <DepartmentSelector
                departments={TEAMS}
                selectedDepartment={selectedDepartment.key}
                onChange={(department) => {
                    setSelectedDepartment(department);
                }}
            />
            <CoverflowCarousel
                key={selectedDepartment.key}
                slides={filteredSlides}
                showCaption
                showNavigation
                showPagination={filteredSlides.length <= 8}
                label={`Avatares · ${selectedDepartment.name}`}
                cardWidth="clamp(160px, calc(110px + 14vw), 328px)"
                rotate={26}
                depth={0.38}
                perspective={4}
                fade={0.13}
                gap={0.15}
            />
        </section>
    );
}

export function DepartmentSelector({
    departments,
    selectedDepartment,
    onChange,
}) {
    const listRef = useRef(null);
    const [scrollEdges, setScrollEdges] = useState({ left: false, right: false });

    useEffect(() => {
        const list = listRef.current;
        if (!list) return;

        const updateEdges = () => {
            setScrollEdges({
                left: list.scrollLeft > 1,
                right: list.scrollLeft + list.clientWidth < list.scrollWidth - 1,
            });
        };

        updateEdges();
        list.addEventListener("scroll", updateEdges, { passive: true });
        const observer = new ResizeObserver(updateEdges);
        observer.observe(list);
        Array.from(list.children).forEach((child) => observer.observe(child));
        return () => {
            list.removeEventListener("scroll", updateEdges);
            observer.disconnect();
        };
    }, [departments]);

    const scrollList = (direction) => {
        const list = listRef.current;
        if (!list) return;
        list.scrollBy({
            left: direction * list.clientWidth * 0.75,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
        });
    };

    return (
        <div className="relative mx-auto w-fit max-w-full 2xl:max-w-7xl">
            <div
            ref={listRef}
            role="group"
            aria-label="Seleccionar departamento"
            className="flex gap-2 overflow-x-auto px-12 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
            {departments.map((department) => {
                const isSelected = department.key === selectedDepartment;

                return (
                    <button
                        key={department.key}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                            if (!isSelected) onChange(department);
                        }}
                        className={[
                            "min-h-11 min-w-28 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary motion-reduce:transition-none",
                            isSelected
                                ? "bg-[color-mix(in_oklab,var(--color-brand-accent)_72%,var(--color-brand-surface))] font-astra-display text-xs uppercase text-brand-ink"
                                : "bg-[color-mix(in_oklab,var(--color-brand-ink)_70%,var(--color-brand-primary))] text-brand-surface hover:bg-brand-primary",
                        ].join(" ")}
                    >
                        {department.name}
                    </button>
                );
            })}
            </div>
            {[
                { side: "left", direction: -1, Icon: ChevronLeft, label: "Ver departamentos anteriores" },
                { side: "right", direction: 1, Icon: ChevronRight, label: "Ver departamentos siguientes" },
            ].map(({ side, direction, Icon, label }) => (
                scrollEdges[side] && (
                    <div
                        key={side}
                        className={[
                            "pointer-events-none absolute inset-y-0 flex w-12 items-center",
                            side === "left"
                                ? "left-0 justify-start bg-linear-to-r from-brand-surface via-brand-surface/90 to-transparent"
                                : "right-0 justify-end bg-linear-to-l from-brand-surface via-brand-surface/90 to-transparent",
                        ].join(" ")}
                    >
                        <button
                            type="button"
                            aria-label={label}
                            onClick={() => scrollList(direction)}
                            className="pointer-events-auto flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-brand-primary transition-colors hover:bg-brand-soft/35 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-primary motion-reduce:transition-none"
                        >
                            <Icon className="size-5" aria-hidden="true" />
                        </button>
                    </div>
                )
            ))}
        </div>
    );
}

