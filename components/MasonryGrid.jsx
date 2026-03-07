"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const masonryItems = [
    {
        id: 1,
        type: "Tall",
        classes: "col-span-1 row-span-2",
        image: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477064/Pencilclad_Wpc_Louvers.png",
    },
    {
        id: 2,
        type: "Square",
        classes: "col-span-1 row-span-1",
        image: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476667/charcoal_moulding_design.jpg",
    },
    {
        id: 3,
        type: "Wide",
        classes: "col-span-1 row-span-1 sm:col-span-2 sm:row-span-1 lg:col-span-2 lg:row-span-1",
        image: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478704/wpc_Exterior_Louvers_2.png",
    },
    {
        id: 4,
        type: "Square",
        classes: "col-span-1 row-span-1",
        image: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477248/White_Color_Pu_Stone.jpg",
    },
    {
        id: 5,
        type: "Tall",
        classes: "col-span-1 row-span-2 md:col-span-1 md:row-span-2",
        image: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478748/wpc_timber_tube_Wholesaler_In_Delhi.png",
    },
    {
        id: 6,
        type: "Square",
        classes: "col-span-1 row-span-1",
        image: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478787/Screenshot_2025-11-11_211820.png",
    },
    {
        id: 7,
        type: "Wide",
        classes: "col-span-1 row-span-1 sm:col-span-2 sm:row-span-1 lg:col-span-2 lg:row-span-1",
        image: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476418/premium_Artificial_grass_installed_photo.jpg",
    },
    {
        id: 8,
        type: "Tall",
        classes: "col-span-1 row-span-2",
        image: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478484/wpc_decking_installed_in_swimming_pool_area.jpg",
    },
    {
        id: 9,
        type: "Square",
        classes: "col-span-1 row-span-1",
        image: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476665/best_charcoal_moulding_in_gurgaon.jpg",
    },
    {
        id: 10,
        type: "CTA",
        classes: "col-span-2 row-span-1 lg:col-span-2 lg:row-span-1",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.12, // Slight delay before grid starts appearing
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: [0.25, 1, 0.5, 1], // Custom bouncy/smooth ease
        },
    },
};

export default function MasonryGrid() {
    const containerRef = useRef(null);
    const itemRefs = useRef({});
    const [isDesktop, setIsDesktop] = useState(false);
    const [cursor, setCursor] = useState(null);
    const [layoutMap, setLayoutMap] = useState({});

    useEffect(() => {
        const updateDesktop = () => {
            setIsDesktop(window.innerWidth >= 1024);
        };

        updateDesktop();
        window.addEventListener("resize", updateDesktop);
        return () => window.removeEventListener("resize", updateDesktop);
    }, []);

    useEffect(() => {
        if (!isDesktop) {
            setLayoutMap({});
            return;
        }

        const measureCenters = () => {
            const nextLayout = {};
            masonryItems.forEach((item) => {
                const el = itemRefs.current[item.id];
                if (!el) return;
                const rect = el.getBoundingClientRect();
                nextLayout[item.id] = {
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                    left: rect.left,
                    right: rect.right,
                    top: rect.top,
                    bottom: rect.bottom,
                };
            });
            setLayoutMap(nextLayout);
        };

        measureCenters();
        window.addEventListener("resize", measureCenters);
        window.addEventListener("scroll", measureCenters, true);
        return () => {
            window.removeEventListener("resize", measureCenters);
            window.removeEventListener("scroll", measureCenters, true);
        };
    }, [isDesktop]);

    const repelMap = useMemo(() => {
        const zero = Object.fromEntries(masonryItems.map((item) => [item.id, { x: 0, y: 0 }]));
        if (!isDesktop || !cursor || Object.keys(layoutMap).length === 0) return zero;

        const influenceRadius = 460; // Wider local field so between-tile cursor also triggers repel.
        const rippleRadius = 260;
        const maxShift = 15; // Increased slightly for more push, still within safe visual distance.
        const epsilon = 0.0001;

        const direct = {};
        const sourceStrength = {};

        masonryItems.forEach((item) => {
            const box = layoutMap[item.id];
            if (!box) {
                direct[item.id] = { x: 0, y: 0 };
                sourceStrength[item.id] = 0;
                return;
            }

            // Calculate vector from center of tile to cursor to ensure natural push direction
            let dx = box.x - cursor.x;
            let dy = box.y - cursor.y;
            let centerDistance = Math.hypot(dx, dy) || epsilon;

            // Normalize vector
            const ux = dx / centerDistance;
            const uy = dy / centerDistance;

            // Use nearest edge for strength calculation so hovering near the edge pushes it hard
            const nearestX = Math.max(box.left, Math.min(cursor.x, box.right));
            const nearestY = Math.max(box.top, Math.min(cursor.y, box.bottom));
            let edgeDistance = Math.hypot(nearestX - cursor.x, nearestY - cursor.y);

            const radial = Math.max(0, 1 - edgeDistance / influenceRadius);
            const strength = Math.pow(radial, 0.85); // Tweak curve for much snappier and stronger repel
            sourceStrength[item.id] = strength;

            direct[item.id] = {
                x: ux * maxShift * strength,
                y: uy * maxShift * strength,
            };
        });

        // Localized ripple: only tiles close to directly-affected tiles receive chained push.
        const result = { ...direct };
        masonryItems.forEach((tile) => {
            const c1 = layoutMap[tile.id];
            if (!c1) return;

            const targetStrength = sourceStrength[tile.id] ?? 0;

            let rippleX = 0;
            let rippleY = 0;

            masonryItems.forEach((source) => {
                if (source.id === tile.id) return;
                if ((sourceStrength[source.id] ?? 0) < 0.08) return;

                const c2 = layoutMap[source.id];
                if (!c2) return;

                const vx = c1.x - c2.x;
                const vy = c1.y - c2.y;
                const d = Math.hypot(vx, vy);
                if (d <= epsilon || d > rippleRadius) return;

                const falloff = Math.pow(1 - d / rippleRadius, 1.35);
                const chainForce = sourceStrength[source.id] * falloff * 0.62;

                rippleX += (vx / d) * maxShift * chainForce;
                rippleY += (vy / d) * maxShift * chainForce;
            });

            const mixedX = result[tile.id].x + rippleX;
            const mixedY = result[tile.id].y + rippleY;
            const mag = Math.hypot(mixedX, mixedY) || epsilon;
            const limited = Math.min(maxShift, mag);
            result[tile.id] = {
                x: (mixedX / mag) * limited,
                y: (mixedY / mag) * limited,
            };
        });

        return result;
    }, [layoutMap, cursor, isDesktop]);

    return (
        <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto bg-zinc-100/45 dark:bg-transparent rounded-2xl">
            <div className="mb-16 text-center">
                <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">
                    Curated Collections
                </h2>
                <p className="text-foreground/60 max-w-2xl mx-auto">
                    Explore our exclusive range of premium tiles, designed to elevate your space with timeless elegance.
                </p>
            </div>

            <motion.div
                ref={containerRef}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }} // Trigger animation slightly before scrolling into full view
                className="grid grid-cols-2 lg:grid-cols-4 grid-flow-dense auto-rows-[200px] gap-4"
                onMouseEnter={(event) => {
                    if (!isDesktop) return;
                    setCursor({ x: event.clientX, y: event.clientY });
                }}
                onMouseMove={(event) => {
                    if (!isDesktop) return;
                    setCursor({ x: event.clientX, y: event.clientY });
                }}
                onMouseLeave={() => {
                    if (!isDesktop) return;
                    setCursor(null);
                }}
            >
                {masonryItems.map((item) => (
                    <motion.div
                        key={item.id}
                        ref={(el) => {
                            itemRefs.current[item.id] = el;
                        }}
                        variants={itemVariants}
                        animate={{
                            x: isDesktop ? (repelMap[item.id]?.x ?? 0) : 0,
                            y: isDesktop ? (repelMap[item.id]?.y ?? 0) : 0,
                        }}
                        transition={{ type: "spring", stiffness: 190, damping: 24, mass: 0.6 }}
                        className={`
                            relative overflow-hidden rounded-lg bg-white border border-zinc-300 dark:bg-white/5 dark:border-white/10
              group cursor-pointer
              transition-colors duration-300 hover:border-accent
              ${item.classes}
            `}
                    >
                        {item.type === "CTA" ? (
                            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-900 to-black text-white p-4 sm:p-6 md:p-8 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:gap-4">
                                <div className="min-w-0 pr-1 sm:pr-2">
                                    <p className="text-accent uppercase font-semibold tracking-[0.12em] text-[11px] sm:text-xs leading-none mb-2">Need Expert Help?</p>
                                    <h3 className="font-serif text-xl sm:text-2xl md:text-3xl leading-[1.08] text-balance">Book A Service Visit</h3>
                                    <p className="text-white/70 text-xs sm:text-sm mt-2 max-w-[26ch] line-clamp-2 sm:line-clamp-none">Schedule your flooring and panel consultation in Gurugram, Delhi NCR.</p>
                                </div>
                                <Link
                                    href="/contact"
                                    className="shrink-0 inline-flex items-center justify-center whitespace-nowrap rounded-full bg-accent text-black font-semibold text-sm sm:text-base px-4 sm:px-5 py-2 sm:py-2.5 hover:brightness-110 transition"
                                >
                                    Book Service
                                </Link>
                            </div>
                        ) : (
                            <>
                                <Image
                                    src={item.image}
                                    alt={`Collection tile ${item.id}`}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 1024px) 50vw, 25vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                            </>
                        )}
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
