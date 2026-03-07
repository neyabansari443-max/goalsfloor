"use client";

import { motion } from "framer-motion";
import { Droplets, ShieldCheck, Zap } from "lucide-react";

const features = [
    {
        title: "Water Resistant",
        description: "Perfect for Indian monsoons and humidity.",
        icon: Droplets,
    },
    {
        title: "10-Year Warranty",
        description: "Quality that stands the test of time.",
        icon: ShieldCheck,
    },
    {
        title: "Fast Installation",
        description: "Transform your wall in just 24 hours.",
        icon: Zap,
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100, damping: 15 },
    },
};

export default function Features() {
    return (
        <section className="py-24 bg-background border-y border-black/10 dark:border-white/10 relative z-10 transition-colors">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
                >
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div key={index} variants={itemVariants} className="flex flex-col items-center">
                                <div className="w-16 h-16 rounded-2xl bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center mb-6 text-accent">
                                    <Icon size={32} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-xl font-serif text-foreground mb-3">{feature.title}</h3>
                                <p className="text-foreground/75 dark:text-foreground/60 leading-relaxed max-w-xs mx-auto">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
