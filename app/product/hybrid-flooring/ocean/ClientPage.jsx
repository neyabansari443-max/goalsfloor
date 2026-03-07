"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, LayoutGrid, Volume2, ShieldCheck, ChevronRight } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function OceanSeriesPage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const parentCategory = categories.find(c => c.id === 'hybrid-flooring');
    const seriesData = parentCategory?.subCategories.find(sub => sub.id === 'ocean');

    if (!seriesData) return null;

    const oceanImages = seriesData.images?.length ? seriesData.images : [];
    const heroImage = oceanImages[0] || seriesData.images[0];
    const showcaseBaseImage = oceanImages[0] || seriesData.images[0];
    const showcaseOverlayImage = oceanImages[1] || oceanImages[0] || seriesData.images[0];
    const showcaseTileImage = oceanImages[2] || oceanImages[1] || oceanImages[0] || seriesData.images[0];
    const showcaseFeatureImage = oceanImages[3] || oceanImages[2] || oceanImages[0] || seriesData.images[0];

    const IconMap = {
        Sparkles: <Sparkles className="w-6 h-6" />,
        LayoutGrid: <LayoutGrid className="w-6 h-6" />,
        Volume2: <Volume2 className="w-6 h-6" />,
        ShieldCheck: <ShieldCheck className="w-6 h-6" />,
    };

    return (
        <main className="min-h-screen bg-neutral-50 dark:bg-[#0a0a0a] font-sans selection:bg-accent selection:text-white pb-12 w-full overflow-x-hidden">

            {/* Navigation Bar Back */}
            <div className="pt-24 md:pt-32 px-4 md:px-8 max-w-[100rem] mx-auto relative z-20">
                <Link href="/product/hybrid-flooring" className="inline-flex items-center gap-2 text-neutral-500 hover:text-accent dark:text-neutral-400 dark:hover:text-accent transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide uppercase">Back to Hybrid Flooring</span>
                </Link>
            </div>

            {/* HERO SECTION */}
            <div className="relative w-full px-4 md:px-8 max-w-[100rem] mx-auto mt-8 mb-20 overflow-hidden">
                <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-5 flex flex-col justify-center"
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full border border-accent bg-accent/5 text-accent text-xs font-bold tracking-[0.2em] uppercase mb-6 w-max">
                            Premium Subcategory
                        </div>
                        <h1 className="text-5xl sm:text-7xl font-serif text-neutral-900 dark:text-white leading-[1.1] mb-6 uppercase tracking-tight break-words">
                            {seriesData.name}
                        </h1>
                        <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed mb-8">
                            {seriesData.description}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.12 }}
                        className="lg:col-span-7 h-[50vh] min-h-[400px] lg:h-[70vh] rounded-[2rem] overflow-hidden relative shadow-2xl border border-accent/60"
                    >
                        <Image
                            src={heroImage}
                            alt={seriesData.name}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    </motion.div>
                </div>
            </div>

            {/* DESCRIPTION & BENEFITS */}
            <section className="py-16 md:py-24 relative bg-white dark:bg-[#121212] border-y border-accent/20 overflow-hidden">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-8">
                            Unparalleled Realism.<br />
                            <span className="text-accent">Total Performance.</span>
                        </h2>
                        <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                            {seriesData.longDescription}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {seriesData.benefits?.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: Math.min(idx * 0.1, 0.12)}}
                                className="bg-stone-50 dark:bg-[#1a1a1a] p-8 rounded-2xl border border-accent/30 hover:border-accent transition-colors group"
                            >
                                <div className="text-accent mb-6 group-hover:scale-110 transition-transform origin-left">
                                    {IconMap[benefit.icon]}
                                </div>
                                <h3 className="text-xl font-medium text-neutral-900 dark:text-white mb-3">
                                    {benefit.title}
                                </h3>
                                <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                                    {benefit.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SPECIFICATIONS & SHOWCASE */}
            <section className="py-16 md:py-24 max-w-[100rem] mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Specs List */}
                    <div className="lg:col-span-1">
                        <motion.h3
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl font-serif text-neutral-900 dark:text-white mb-8 border-b border-accent/30 pb-4"
                        >
                            Technical Specifications
                        </motion.h3>
                        <ul className="space-y-6">
                            {seriesData.specifications?.map((spec, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: Math.min(idx * 0.1, 0.12)}}
                                    className="flex flex-col"
                                >
                                    <span className="text-xs text-accent uppercase tracking-wider font-bold mb-1">{spec.label}</span>
                                    <span className="text-neutral-800 dark:text-neutral-200 font-medium">{spec.value}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    {/* Image Grid */}
                    <div className="lg:col-span-2 grid grid-cols-2 gap-4 h-[400px] sm:h-[500px] lg:h-[600px]">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="col-span-2 row-span-2 md:col-span-1 md:row-span-2 relative flex items-center justify-center p-4 lg:p-8"
                        >
                            {/* Base Image */}
                            <div className="absolute top-0 left-0 lg:top-4 lg:left-4 w-[65%] h-[65%] rounded-2xl overflow-hidden shadow-xl border-[4px] lg:border-[6px] border-white dark:border-[#121212] z-0">
                                <Image src={showcaseBaseImage} alt="Ocean Showcase Base" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                            </div>
                            {/* Overlapping Image */}
                            <div className="absolute bottom-4 right-4 lg:bottom-8 lg:right-8 w-[60%] h-[60%] rounded-2xl overflow-hidden shadow-2xl border-[4px] lg:border-[6px] border-white dark:border-[#121212] z-10">
                                <Image src={showcaseOverlayImage} alt="Ocean Showcase Overlay" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden hidden md:block border border-accent/50"
                        >
                            <Image src={showcaseTileImage} alt="Showcase 2" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden hidden md:block bg-neutral-900 border border-accent/50 p-6 flex flex-col justify-end"
                        >
                            <Image src={showcaseFeatureImage} alt="Showcase Feature" fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/45" />
                            <h4 className="relative z-10 text-white font-serif text-2xl mb-2">Designed for the elements.</h4>
                            <p className="relative z-10 text-white/70 text-sm">Perfect for residential & commercial applications.</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </main>
    );
}
