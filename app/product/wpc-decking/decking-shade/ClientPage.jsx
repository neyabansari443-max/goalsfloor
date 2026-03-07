"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Building, CloudSun, BugOff, Thermometer } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function DeckingShadePage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const parentCategory = categories.find(c => c.id === 'wpc-decking');
    const seriesData = parentCategory?.subCategories?.find(sub => sub.id === 'decking-shade');

    if (!seriesData) return null;

    const IconMap = {
        Building: <Building className="w-6 h-6" />,
        CloudSun: <CloudSun className="w-6 h-6" />,
        BugOff: <BugOff className="w-6 h-6" />,
        Thermometer: <Thermometer className="w-6 h-6" />,
    };

    return (
        <main className="min-h-screen bg-stone-50 md:bg-stone-100 dark:bg-[#070707] dark:md:bg-[#0a0a0a] text-neutral-900 dark:text-white font-sans selection:bg-accent selection:text-white pb-12 w-full overflow-x-hidden">

            {/* Top Navigation */}
            <div className="pt-24 md:pt-32 px-4 md:px-8 max-w-[100rem] mx-auto relative z-20 mb-8 w-full flex">
                <Link href="/product/wpc-decking" className="inline-flex items-center gap-2 text-neutral-500 hover:text-accent dark:text-neutral-400 dark:hover:text-accent transition-colors bg-white/50 dark:bg-black/50 px-4 py-2 rounded-full backdrop-blur-md border border-black/5 dark:border-white/5 shadow-sm">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide">Back to Decking</span>
                </Link>
            </div>

            {/* OUTDOOR HERO */}
            <div className="relative w-full max-w-[100rem] mx-auto px-4 md:px-8 mb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full h-[50vh] min-h-[400px] lg:h-[70vh] rounded-[2rem] overflow-hidden shadow-2xl order-2 lg:order-1 border-4 border-white dark:border-[#1a1a1a]"
                >
                    <Image
                        src={seriesData.images[0]}
                        alt={seriesData.name}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-[2s]"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute bottom-8 left-8 bg-black/40 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white max-w-xs">
                        <div className="flex items-center gap-3 mb-2">
                            <CloudSun className="w-5 h-5 text-accent" />
                            <span className="text-xs uppercase tracking-widest font-bold">UV Rated</span>
                        </div>
                        <p className="text-sm font-light">Engineered for direct overhead sunlight exposure.</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col justify-center order-1 lg:order-2 lg:pr-12"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full border border-accent bg-accent/5 text-accent text-xs font-bold tracking-[0.2em] uppercase mb-6 w-max shadow-sm">
                        Exterior Canopy System
                    </div>
                    <h1 className="text-5xl sm:text-7xl font-serif leading-[1.1] mb-6 tracking-tight text-neutral-900 dark:text-white">
                        {seriesData.name}
                    </h1>
                    <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed mb-10">
                        {seriesData.description}
                    </p>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-10 bg-white dark:bg-[#121212] p-8 rounded-3xl border border-black/5 dark:border-white/5 shadow-md">
                        {seriesData.specifications?.slice(0, 4).map((spec, idx) => (
                            <div key={idx} className="flex flex-col">
                                <span className="text-accent text-[10px] uppercase tracking-widest font-bold mb-2">{spec.label}</span>
                                <span className="text-neutral-800 dark:text-neutral-200 font-medium text-sm md:text-base leading-snug">{spec.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* PERFORMANCE SECTION */}
            <section className="py-24 relative bg-white dark:bg-[#111] border-y border-black/5 dark:border-white/5">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2" />

                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-1 xl:grid-cols-12 gap-16 relative z-10 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="xl:col-span-5"
                    >
                        <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-8">
                            A Cohesive <br />Outdoor Masterpiece.
                        </h2>
                        <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed font-light mb-8">
                            {seriesData.longDescription}
                        </p>
                    </motion.div>

                    <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {seriesData.benefits?.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: Math.min(idx * 0.1, 0.12)}}
                                className="bg-stone-50 dark:bg-[#1a1a1a] p-8 md:p-10 rounded-3xl border border-black/5 dark:border-white/5 hover:border-accent/40 transition-colors group relative overflow-hidden shadow-sm hover:shadow-xl"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#222] shadow-sm flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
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

            {/* INSPIRATION GALLERY */}
            <section className="py-24 border-t border-transparent">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-6">Outdoor Deployments</h2>
                    <p className="text-neutral-500 max-w-2xl mx-auto">Explore how Decking Shades transform open terraces and poolside environments into premium, weather-resistant living spaces.</p>
                </div>
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {[...Array(8)].map((_, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min((idx % 4) * 0.1, 0.12)}}
                            className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-lg group border border-black/5 dark:border-white/5 bg-[#111]"
                        >
                            <Image
                                src={seriesData.images[idx % seriesData.images.length]}
                                alt={`Decking Shade Gallery ${idx + 1}`}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-[1.5s]"
                            />
                            {/* Sun-kissed overlay effect */}
                            <div className="absolute inset-0 bg-yellow-500/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500" />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>
            </section>

        </main>
    );
}
