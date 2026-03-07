"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutLayered() {
    return (
        <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

                {/* Left: Layered Images */}
                <div className="w-full lg:w-1/2 relative h-[500px] md:h-[650px] flex items-center justify-center order-2 lg:order-1">

                    {/* Base Image (Tall) */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="absolute left-0 md:left-8 top-0 w-[80%] md:w-[70%] h-[85%] rounded-lg overflow-hidden shadow-2xl bg-white/5"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop" // Elegant interior with prominent wall textures
                            alt="Installation view"
                            fill
                            className="object-cover"
                        />
                        {/* Dark overlay for base image */}
                        <div className="absolute inset-0 bg-black/20 mix-blend-multiply" />
                    </motion.div>

                    {/* Overlay Image (Square, Offset) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, y: 30 }}
                        whileInView={{ opacity: 1, x: 0, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
                        // Apply parallax effect on hover
                        whileHover={{ y: -10 }}
                        className="absolute right-0 bottom-0 md:-bottom-8 w-[60%] md:w-[50%] aspect-square rounded-lg overflow-hidden shadow-2xl border-4 md:border-8 border-background bg-white/5 z-10"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1574739782594-db4ead022697?q=80&w=800&auto=format&fit=crop" // Close up of wood/panel texture
                            alt="Close-up texture detail"
                            fill
                            className="object-cover"
                        />
                    </motion.div>

                    {/* Decorative Element */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.12 }}
                        className="absolute top-10 right-10 w-24 h-24 border border-accent/30 rounded-full -z-10"
                    />

                </div>

                {/* Right: Content */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center order-1 lg:order-2">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="block text-accent text-sm font-medium tracking-widest uppercase mb-4">
                            Our Vision
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground mb-6 leading-tight">
                            More Than Just <br className="hidden lg:block" /> Wall Covering.
                        </h2>
                        <p className="text-foreground/70 mb-10 text-lg leading-relaxed max-w-xl">
                            We bring you architectural-grade panels that merge commercial durability with residential aesthetics. Elevate any space instantly with premium finishes. No painting required, ever.
                        </p>

                        {/* Stats Row */}
                        <div className="flex items-center gap-12 mt-4 pt-8 border-t border-white/10">
                            <div>
                                <span className="block text-3xl font-serif text-accent mb-1">500+</span>
                                <span className="text-sm tracking-widest text-foreground/50 uppercase font-medium">Projects</span>
                            </div>
                            <div className="h-12 w-px bg-white/10" />
                            <div>
                                <span className="block text-3xl font-serif text-accent mb-1">15+</span>
                                <span className="text-sm tracking-widest text-foreground/50 uppercase font-medium">Years Warranty</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
