"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import Link from "next/link";

const headline = "Redefining Luxury Spaces";

export default function Hero() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 100 };
    const smoothX = useSpring(mouseX, springConfig);
    const smoothY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth - 0.5) * 40; // max shift 20px
            const y = (clientY / window.innerHeight - 0.5) * 40;
            mouseX.set(-x);
            mouseY.set(-y);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    const words = headline.split(" ");

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.12,
            },
        },
    };

    const wordVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
        },
    };

    return (
        <section className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-background">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ x: smoothX, y: smoothY, scale: 1.05 }}
                className="absolute inset-0 z-0"
            >
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop')" }}
                />
                {/* Black Overlay 40% */}
                <div className="absolute inset-0 bg-black/40" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 text-center px-4">
                <motion.h1
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium text-foreground overflow-hidden flex flex-wrap justify-center gap-x-4 md:gap-x-6"
                >
                    {words.map((word, index) => (
                        <motion.span key={index} variants={wordVariants} className="inline-block">
                            {word}
                        </motion.span>
                    ))}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
                    className="mt-8 text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto font-light tracking-wide"
                >
                    Discover curated collections of premium tiles that transform your vision into an extraordinary reality.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.12 }}
                    className="mt-12 flex items-center justify-center gap-6"
                >
                    <Link
                        href="/collections"
                        className="inline-flex items-center justify-center px-8 py-4 bg-accent text-background font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-white transition-colors duration-300"
                    >
                        Explore Collection
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
