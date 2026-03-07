"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Droplets, Bug, Sparkles } from "lucide-react"; // Using Sparkles for zero maintenance

const features = [
    {
        title: "100% Waterproof",
        description: "Highly resistant to moisture, dampness, and liquid spills. Perfect for Indian climates.",
        icon: Droplets,
    },
    {
        title: "Termite Proof",
        description: "Synthetic core composition ensures absolutely zero pest or borer damage over time.",
        icon: Bug,
    },
    {
        title: "Zero Maintenance",
        description: "Pre-finished surface means no polishing, sanding, or painting needed for 10 years.",
        icon: Sparkles,
    },
];

export default function MaterialShowcase() {
    return (
        <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto bg-background border-y border-black/10 dark:border-white/10 relative z-10 w-full mb-24 transition-colors">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

                {/* Left: Text & Features */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="block text-accent text-sm font-medium tracking-widest uppercase mb-4">
                            Engineering Excellence
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
                            Why Choose WPC?
                        </h2>
                        <p className="text-foreground/60 mb-12 text-lg leading-relaxed max-w-lg">
                            Wood Plastic Composite (WPC) and advanced acoustic panels offer the warmth of real wood without any of its natural drawbacks.
                        </p>

                        {/* Feature List */}
                        <div className="space-y-8">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: Math.min(0.1 + (index * 0.1), 0.12)}}
                                        className="flex items-start gap-6 group"
                                    >
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-300">
                                            <Icon size={20} strokeWidth={2} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-serif text-foreground mb-2 group-hover:text-accent transition-colors">
                                                {feature.title}
                                            </h4>
                                            <p className="text-foreground/50 leading-relaxed text-sm max-w-sm">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>

                {/* Right: Full Width Image (Zig-Zag) */}
                <div className="w-full lg:w-1/2 h-[500px] md:h-[700px] relative rounded-lg overflow-hidden shadow-2xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 1.05 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="absolute inset-0 w-full h-full"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop" // Architectural details, close up of slats/louvers
                            alt="Material Quality Detail"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent opacity-40 lg:opacity-80 dark:opacity-100" />
                        <div className="absolute inset-0 border border-black/10 dark:border-white/10 rounded-lg pointer-events-none" />
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
