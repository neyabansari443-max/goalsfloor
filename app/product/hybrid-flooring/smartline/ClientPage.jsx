"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Wrench, Droplets, Square, ShieldCheck, CheckCircle2 } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function SmartlineSeriesPage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const parentCategory = categories.find(c => c.id === 'hybrid-flooring');
    const seriesData = parentCategory?.subCategories.find(sub => sub.id === 'smartline');
    const oceanSeries = parentCategory?.subCategories.find(sub => sub.id === 'ocean');

    if (!seriesData) return null;

    const smartlineUniqueImages = Array.from(new Set(seriesData.images || []));
    const mixedGalleryImages = Array.from(
        new Set([
            ...(parentCategory?.images || []),
            ...(oceanSeries?.images || []),
            ...smartlineUniqueImages,
        ])
    );
    const heroImage = smartlineUniqueImages[1] || smartlineUniqueImages[0] || mixedGalleryImages[0] || seriesData.images[0];
    const splitBaseImage = smartlineUniqueImages[0] || mixedGalleryImages[1] || heroImage;
    const splitOverlayImage = smartlineUniqueImages[1] || mixedGalleryImages[2] || heroImage;

    const IconMap = {
        Wrench: <Wrench className="w-6 h-6" />,
        Droplets: <Droplets className="w-6 h-6" />,
        Square: <Square className="w-6 h-6" />,
        ShieldCheck: <ShieldCheck className="w-6 h-6" />,
    };

    return (
        <main className="min-h-screen bg-[#f8f9fa] dark:bg-[#080808] font-sans selection:bg-accent selection:text-white pb-12 w-full overflow-x-hidden">

            {/* Top Back Link */}
            <div className="pt-24 md:pt-32 px-4 md:px-8 max-w-[100rem] mx-auto relative z-20 mb-8">
                <Link href="/product/hybrid-flooring" className="inline-flex items-center gap-2 text-neutral-500 hover:text-accent dark:text-neutral-400 dark:hover:text-accent transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide uppercase">Back to Hybrid Flooring</span>
                </Link>
            </div>

            {/* HERO SECTION: Wide & Cinematic */}
            <div className="relative w-full max-w-[100rem] mx-auto px-4 md:px-8 mb-24 overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto mb-12"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full border border-accent bg-accent/5 text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4">
                        Modern Practicality
                    </div>
                    <h1 className="text-5xl sm:text-7xl font-serif text-neutral-900 dark:text-white leading-[1.1] mb-6 uppercase tracking-tight break-words">
                        {seriesData.name}
                    </h1>
                    <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                        {seriesData.description}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.12 }}
                    className="relative w-full h-[40vh] md:h-[60vh] lg:h-[70vh] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] border border-accent/60"
                >
                    <Image
                        src={heroImage}
                        alt={seriesData.name}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-md bg-white/90 dark:bg-black/90 backdrop-blur-md p-6 rounded-2xl border border-accent/30">
                        <h3 className="text-xl font-serif text-neutral-900 dark:text-white mb-2">Engineered Excellence</h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Precision manufacturing meets everyday resilience.</p>
                    </div>
                </motion.div>
            </div>

            {/* SPLIT CONTENT ROW: Benefits */}
            <section className="py-16 md:py-24 bg-white dark:bg-[#111111] border-y border-black/5 dark:border-white/5 relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] pointer-events-none translate-y-1/2 translate-x-1/2" />

                <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6 }}
                            className="relative h-[400px] sm:h-[500px] flex items-center justify-center p-4 md:p-8"
                        >
                            {/* Base Image */}
                            <div className="absolute top-4 left-4 md:top-8 md:left-8 w-[60%] h-[60%] rounded-3xl overflow-hidden shadow-xl border-[6px] border-white dark:border-[#111111] bg-neutral-100">
                                <Image src={splitBaseImage} alt="Smartline Base" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                            </div>
                            {/* Overlapping Image */}
                            <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 w-[55%] h-[55%] rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white dark:border-[#111111] z-10 bg-neutral-200">
                                <Image src={splitOverlayImage} alt="Smartline Overlay" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                            </div>
                        </motion.div>

                        <div className="flex flex-col justify-center">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-6"
                            >
                                Built for the <br /><span className="text-accent underline decoration-1 underline-offset-8">Fast-Paced</span> Life.
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.12 }}
                                className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed font-light mb-12"
                            >
                                {seriesData.longDescription}
                            </motion.p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {seriesData.benefits?.map((benefit, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        transition={{ duration: 0.6, delay: Math.min(idx * 0.1, 0.12)}}
                                        className="flex flex-col p-6 rounded-2xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/10 hover:border-accent dark:hover:border-accent transition-colors"
                                    >
                                        <div className="text-accent mb-4">
                                            {IconMap[benefit.icon] || <CheckCircle2 className="w-6 h-6" />}
                                        </div>
                                        <h4 className="text-lg font-medium text-neutral-900 dark:text-white mb-2">{benefit.title}</h4>
                                        <p className="text-sm text-neutral-500 dark:text-neutral-400">{benefit.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SPECIFICATIONS */}
            <section className="py-20 md:py-32 max-w-[100rem] mx-auto px-4 md:px-8 text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-accent font-bold tracking-widest uppercase text-xs mb-4 block"
                >
                    Technical Data
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-16"
                >
                    Series Specifications
                </motion.h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8 max-w-5xl mx-auto relative z-10">
                    {seriesData.specifications?.map((spec, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min(idx * 0.1, 0.12)}}
                            className="bg-white dark:bg-[#121212] p-8 rounded-[2rem] border border-accent/20 shadow-sm flex flex-col items-center justify-center text-center hover:border-accent transition-colors h-40"
                        >
                            <span className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-widest font-bold mb-3 block">{spec.label}</span>
                            <span className="text-sm md:text-base font-medium text-neutral-900 dark:text-white">{spec.value}</span>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* INSPIRATION GALLERY */}
            <section className="py-16 md:py-24 bg-neutral-50 dark:bg-[#050505] border-t border-black/5 dark:border-white/5">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-4">Gallery Showcase</h2>
                    <p className="text-neutral-500">See the Smartline Series in action across various spaces.</p>
                </div>
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
                    {/* Render mixed gallery: Hybrid + Ocean + Smartline */}
                    {[...Array(8)].map((_, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min((idx % 4) * 0.1, 0.12)}}
                            className="relative aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-md group border border-accent/20"
                        >
                            <Image
                                src={mixedGalleryImages[idx % mixedGalleryImages.length] || heroImage}
                                alt={`Smartline Gallery ${idx + 1}`}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>
            </section>

        </main>
    );
}
