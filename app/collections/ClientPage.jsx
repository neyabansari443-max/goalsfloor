"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { categories } from "@/lib/collectionsData";
import { getImageUrl } from "@/utils/cloudinary";

// Shared state for magnetic cards to ensure only one is active
const globalMagneticState = {
    activeCardId: null,
    minDistance: Infinity,
    lastUpdate: 0
};

// Magnetic Card Component (Proximity Based - Exclusive)
function MagneticCard({ category, optimizedImageUrl }) {
    const ref = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    // Mouse coordinates relative to card center
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Spring physics for smooth magnetic return
    const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
    const mouseXSpring = useSpring(x, springConfig);
    const mouseYSpring = useSpring(y, springConfig);

    useEffect(() => {
        const handleGlobalMouseMove = (e) => {
            if (!ref.current) return;

            // Reset global state on exactly the first card's calculation for this frame
            if (e.timeStamp !== globalMagneticState.lastUpdate) {
                globalMagneticState.lastUpdate = e.timeStamp;
                globalMagneticState.activeCardId = null;
                globalMagneticState.minDistance = Infinity;
            }

            const rect = ref.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const distanceX = e.clientX - centerX;
            const distanceY = e.clientY - centerY;
            const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

            const magneticRadius = 250;

            // Immediately register if we are the closest so far in this frame
            if (distance < magneticRadius && distance < globalMagneticState.minDistance) {
                globalMagneticState.minDistance = distance;
                globalMagneticState.activeCardId = category.id;
            }

            // We need a small delay (setTimeout 0) to evaluate *after* all cards have reported their distance
            // for this specific mouse movement frame.
            setTimeout(() => {
                if (globalMagneticState.activeCardId === category.id) {
                    // We are the winning (closest) card!
                    const pullDistance = 1;

                    x.set(distanceX / pullDistance);
                    y.set(distanceY / pullDistance);

                    setIsHovered(
                        e.clientX >= rect.left && e.clientX <= rect.right &&
                        e.clientY >= rect.top && e.clientY <= rect.bottom
                    );
                } else {
                    // We didn't win, or we are out of range
                    x.set(0);
                    y.set(0);
                    setIsHovered(false);
                }
            }, 0);
        };

        window.addEventListener("mousemove", handleGlobalMouseMove);
        return () => window.removeEventListener("mousemove", handleGlobalMouseMove);
    }, [x, y, category.id]);

    return (
        <motion.div
            ref={ref}
            style={{ x: mouseXSpring, y: mouseYSpring }}
            className="w-full max-w-[500px] mx-auto z-10 hover:z-50 relative"
        >
            <Link
                href={`/product/${category.id}`}
                className="group relative rounded-3xl block overflow-hidden aspect-[4/3] flex flex-col justify-end bg-neutral-900 shadow-xl transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
                {/* Background Image Container with scale logic */}
                <motion.div
                    className="absolute inset-0 z-0 origin-center"
                    animate={{ scale: isHovered ? 1.08 : 1 }}
                    transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                >
                    <Image
                        src={optimizedImageUrl}
                        alt={category.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </motion.div>

                {/* Interactive Golden Border on Hover */}
                <motion.div
                    className="absolute inset-0 z-30 rounded-3xl border-2 border-accent/0 pointer-events-none"
                    animate={{
                        borderColor: isHovered ? "rgba(212, 175, 55, 0.8)" : "rgba(212, 175, 55, 0)",
                        boxShadow: isHovered ? "0 0 40px rgba(212, 175, 55, 0.4), inset 0 0 20px rgba(212, 175, 55, 0.3)" : "0 0 0px rgba(212, 175, 55, 0), inset 0 0 0px rgba(212, 175, 55, 0)"
                    }}
                    transition={{ duration: 0.3 }}
                />

                {/* Heavy Dark Gradient for Text Legibility (Bottom-Left focus) */}
                <motion.div
                    className="absolute inset-x-0 bottom-0 h-3/4 z-10 bg-gradient-to-t from-black/95 via-black/50 to-transparent"
                    animate={{ opacity: isHovered ? 1 : 0.8 }}
                    transition={{ duration: 0.6 }}
                />
                <motion.div
                    className="absolute inset-0 z-10 bg-black/10"
                    animate={{ backgroundColor: isHovered ? "rgba(0,0,0,0)" : "rgba(0,0,0,0.1)" }}
                    transition={{ duration: 0.6 }}
                />

                {/* Bold Text Showcase */}
                <motion.div
                    className="relative z-20 p-6 md:p-8"
                    animate={{ y: isHovered ? -8 : 0 }}
                    transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                >
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-[#D4AF37] mb-2 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] tracking-wide">
                        {category.name}
                    </h2>
                    <motion.p
                        className="text-white/80 font-medium text-sm drop-shadow-md max-w-sm leading-relaxed"
                        animate={{ opacity: isHovered ? 1 : 0.9 }}
                    >
                        {category.description}
                    </motion.p>
                </motion.div>
            </Link>
        </motion.div>
    );
}



export default function CollectionsPage() {
    const cardEntranceVariants = {
        hidden: (index) => {
            const direction = index % 4;

            if (direction === 0) {
                return { opacity: 0, x: -90, y: 20, scale: 0.96, rotate: -2.5 };
            }

            if (direction === 1) {
                return { opacity: 0, x: 90, y: 20, scale: 0.96, rotate: 2.5 };
            }

            if (direction === 2) {
                return { opacity: 0, y: 80, scale: 0.95, rotate: 1.5 };
            }

            return { opacity: 0, y: -80, scale: 0.95, rotate: -1.5 };
        },
        visible: (index) => ({
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            rotate: 0,
            transition: {
                duration: 0.6,
                delay: Math.min((index % 6) * 0.08, 0.12),
                ease: [0.22, 1, 0.36, 1]
            }
        })
    };

    return (
        <main className="min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-[80rem] mx-auto overflow-hidden text-foreground">
            {/* Header section with scroll-triggered premium staggered animation */}
            <motion.header
                className="mb-16 text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1 }
                    }
                }}
            >
                <motion.span
                    variants={{
                        hidden: { opacity: 0, y: 20, letterSpacing: "0.1em" },
                        visible: { opacity: 1, y: 0, letterSpacing: "0.2em", transition: { duration: 0.6, ease: "easeOut" } }
                    }}
                    className="text-accent text-sm font-bold uppercase mb-4 block"
                >
                    Luxury Materials
                </motion.span>

                <div className="overflow-hidden">
                    <motion.h1
                        variants={{
                            hidden: { opacity: 0, y: "100%" },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } }
                        }}
                        className="text-5xl md:text-6xl font-serif text-foreground dark:text-white mb-6"
                    >
                        Our Collections
                    </motion.h1>
                </div>

                <motion.p
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.12, ease: "easeOut" } }
                    }}
                    className="text-foreground/65 dark:text-white/60 max-w-2xl mx-auto text-lg md:text-xl"
                >
                    A curated showcase of high-end architectural materials designed for the finest modern spaces.
                </motion.p>
            </motion.header>

            {/* Magnetic Card Grid with one-by-one directional scroll entrance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 justify-items-center">
                {categories.map((category, index) => {
                    const optimizedImageUrl = getImageUrl(category.image, {
                        width: 800,
                        crop: "fill",
                        quality: "auto:good"
                    });

                    return (
                        <motion.div
                            key={category.id}
                            custom={index}
                            variants={cardEntranceVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25, margin: "0px 0px -10% 0px" }}
                            className="w-full relative"
                        >
                            <MagneticCard
                                category={category}
                                optimizedImageUrl={optimizedImageUrl}
                            />
                        </motion.div>
                    );
                })}
            </div>
        </main>
    );
}
