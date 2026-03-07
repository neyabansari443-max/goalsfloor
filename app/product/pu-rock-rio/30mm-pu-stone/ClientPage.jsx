"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Layers, Wrench, ShieldCheck, Droplets } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function ThirtyMmPuStonePage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const parentCategory = categories.find(c => c.id === 'pu-rock-rio');
    const seriesData = parentCategory?.subCategories.find(sub => sub.id === '30mm-pu-stone');

    if (!seriesData) return null;

    const IconMap = {
        Layers: <Layers className="w-6 h-6" />,
        Wrench: <Wrench className="w-6 h-6" />,
        ShieldCheck: <ShieldCheck className="w-6 h-6" />,
        Droplets: <Droplets className="w-6 h-6" />,
    };

    return (
        <main className="min-h-screen bg-stone-50 dark:bg-[#070707] font-sans selection:bg-accent selection:text-white pb-12 w-full overflow-x-hidden">

            {/* Top Back Link */}
            <div className="pt-24 md:pt-32 px-4 md:px-8 max-w-[100rem] mx-auto relative z-20 mb-4">
                <Link href="/product/pu-rock-rio" className="inline-flex items-center gap-2 text-neutral-500 hover:text-accent dark:text-neutral-400 dark:hover:text-accent transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide uppercase">Back to PU Rock Rio</span>
                </Link>
            </div>

            {/* HERO SECTION: Ultra Slim Focus */}
            <div className="relative w-full max-w-[100rem] mx-auto px-4 md:px-8 mb-20 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.12 }}
                        className="relative w-full h-[50vh] min-h-[400px] lg:h-[70vh] rounded-[2rem] overflow-hidden border border-accent/60 shadow-2xl order-2 lg:order-1"
                    >
                        <Image
                            src={seriesData.images[0]}
                            alt={seriesData.name}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10">
                            <div className="bg-black/50 backdrop-blur-md border border-white/20 p-4 rounded-xl inline-flex items-center gap-4">
                                <span className="text-accent text-3xl font-serif">30</span>
                                <div className="h-8 w-[1px] bg-white/30" />
                                <span className="text-white text-xs uppercase tracking-widest font-bold">Millimeter<br />Profile</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col justify-center order-1 lg:order-2 lg:pl-8"
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full border border-accent bg-accent/5 text-accent text-xs font-bold tracking-[0.2em] uppercase mb-6 w-max">
                            Ultra-Lightweight Series
                        </div>
                        <h1 className="text-5xl sm:text-7xl font-serif text-neutral-900 dark:text-white leading-[1.1] mb-6 tracking-tight">
                            {seriesData.name}
                        </h1>
                        <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed mb-10">
                            {seriesData.description}
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            {seriesData.specifications?.slice(0, 2).map((spec, idx) => (
                                <div key={idx} className="flex flex-col">
                                    <span className="text-accent text-[10px] uppercase tracking-widest font-bold mb-1">{spec.label}</span>
                                    <span className="text-neutral-800 dark:text-neutral-200 font-medium text-lg">{spec.value}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* DESCRIPTION & BENEFITS */}
            <section className="py-20 relative bg-white dark:bg-[#111111] border-y border-accent/10">
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-1 xl:grid-cols-12 gap-16 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="xl:col-span-5"
                    >
                        <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-8">
                            Zero Reinforcement.<br />
                            <span className="text-accent line-through decoration-1 decoration-accent/40 mr-2 opacity-50">Heavy</span> Absolute Reality.
                        </h2>
                        <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                            {seriesData.longDescription}
                        </p>
                    </motion.div>

                    <div className="xl:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {seriesData.benefits?.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: Math.min(idx * 0.1, 0.12)}}
                                className="bg-neutral-50 dark:bg-[#1a1a1a] p-8 rounded-2xl border border-accent/20 hover:border-accent transition-colors group relative overflow-hidden"
                            >
                                <div className="absolute -right-4 -top-4 opacity-5 pointer-events-none group-hover:scale-150 transition-transform duration-700">
                                    {IconMap[benefit.icon]}
                                </div>
                                <div className="text-accent mb-6 relative z-10">
                                    {IconMap[benefit.icon]}
                                </div>
                                <h3 className="text-xl font-medium text-neutral-900 dark:text-white mb-3 relative z-10">
                                    {benefit.title}
                                </h3>
                                <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed relative z-10">
                                    {benefit.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FULL SPECS & SHOWCASE */}
            <section className="py-20 max-w-[100rem] mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20 items-center">

                    <div className="w-full relative h-[400px] md:h-[600px] rounded-[2rem] overflow-hidden border-[6px] border-white dark:border-[#151515] shadow-xl group lg:col-span-1">
                        <Image src={seriesData.images[1]} alt="Detail View" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>

                    <div className="lg:col-span-2">
                        <motion.h3
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl font-serif text-neutral-900 dark:text-white mb-10 pb-4 border-b border-accent/20"
                        >
                            Technical Specifications
                        </motion.h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12">
                            {seriesData.specifications?.map((spec, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: Math.min(idx * 0.1, 0.12)}}
                                    className="flex flex-col relative"
                                >
                                    <span className="absolute -left-4 top-1 w-1.5 h-1.5 rounded-full bg-accent" />
                                    <span className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-widest font-bold mb-2">{spec.label}</span>
                                    <span className="text-neutral-900 dark:text-neutral-100 font-medium text-lg">{spec.value}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* INSPIRATION GALLERY */}
            <section className="py-16 md:py-24 bg-neutral-900 border-t border-accent/20">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Installation Gallery</h2>
                    <p className="text-neutral-400">See the 30mm PU Stone profile in various premium architectural settings.</p>
                </div>
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
                    {[...Array(8)].map((_, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min((idx % 4) * 0.1, 0.12)}}
                            className="relative aspect-square rounded-2xl overflow-hidden shadow-md group border border-accent/20"
                        >
                            <Image
                                src={seriesData.images[idx % seriesData.images.length]}
                                alt={`30mm Installation Gallery ${idx + 1}`}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>
            </section>

        </main>
    );
}
