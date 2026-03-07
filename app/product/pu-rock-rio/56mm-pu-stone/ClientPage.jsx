"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Layers, Volume2, ShieldCheck, Thermometer } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function FiftySixMmPuStonePage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const parentCategory = categories.find(c => c.id === 'pu-rock-rio');
    const seriesData = parentCategory?.subCategories.find(sub => sub.id === '56mm-pu-stone');

    if (!seriesData) return null;

    const IconMap = {
        Layers: <Layers className="w-5 h-5" />,
        Volume2: <Volume2 className="w-5 h-5" />,
        ShieldCheck: <ShieldCheck className="w-5 h-5" />,
        Thermometer: <Thermometer className="w-5 h-5" />,
    };

    return (
        <main className="min-h-screen bg-[#f9f9f9] dark:bg-[#050505] font-sans selection:bg-accent selection:text-white pb-12 w-full overflow-x-hidden">

            {/* Top Navigation */}
            <div className="pt-24 md:pt-32 px-4 md:px-8 max-w-[100rem] mx-auto relative z-20 mb-8">
                <Link href="/product/pu-rock-rio" className="inline-flex items-center gap-2 text-neutral-500 hover:text-accent dark:text-neutral-400 dark:hover:text-accent transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide uppercase">Back to Collection</span>
                </Link>
            </div>

            {/* DRAMATIC HERO */}
            <div className="relative w-full max-w-[100rem] mx-auto px-4 md:px-8 mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full border border-accent/40 bg-accent/5 text-accent text-xs font-bold tracking-[0.2em] uppercase mb-6">
                        Deep Relief Profile
                    </div>
                    <h1 className="text-5xl sm:text-7xl font-serif text-neutral-900 dark:text-white leading-[1.1] mb-6 tracking-tight uppercase">
                        {seriesData.name}
                    </h1>
                    <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                        {seriesData.description}
                    </p>
                </motion.div>

                {/* Overlapping Hero Images */}
                <div className="relative h-[50vh] min-h-[400px] md:h-[70vh] flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: -50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.12 }}
                        className="absolute left-0 md:left-10 w-[70%] md:w-[60%] h-[80%] rounded-[2rem] overflow-hidden shadow-2xl border border-accent/30 z-0"
                    >
                        <Image src={seriesData.images[0]} alt="56mm Base" fill className="object-cover" priority />
                        <div className="absolute inset-0 bg-black/10 dark:bg-black/40" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50, y: 30 }}
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.12 }}
                        className="absolute right-0 md:right-10 top-10 md:top-20 w-[55%] md:w-[45%] h-[75%] rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-4 border-white dark:border-[#111111] z-10"
                    >
                        <Image src={seriesData.images[1] || seriesData.images[0]} alt="56mm Overlay" fill className="object-cover" priority />
                    </motion.div>
                </div>
            </div>

            {/* NARRATIVE SECTION */}
            <section className="py-20 bg-white dark:bg-[#111111] border-y border-black/5 dark:border-white/5 relative overflow-hidden">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-8"
                            >
                                Authentic Light <br />& Shadow Play.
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

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {seriesData.benefits?.map((benefit, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: Math.min(0.1 * idx, 0.12)}}
                                        className="flex items-start gap-4"
                                    >
                                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                                            {IconMap[benefit.icon]}
                                        </div>
                                        <div>
                                            <h4 className="text-base font-medium text-neutral-900 dark:text-white mb-1">{benefit.title}</h4>
                                            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{benefit.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Visual Spec Layout */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-neutral-50 dark:bg-[#1a1a1a] rounded-[2rem] p-8 md:p-12 border border-accent/20 h-full flex flex-col justify-center"
                        >
                            <h3 className="text-2xl font-serif text-neutral-900 dark:text-white mb-10 text-center">Technical Data</h3>
                            <div className="space-y-8">
                                {seriesData.specifications?.map((spec, idx) => (
                                    <div key={idx} className="flex justify-between items-center border-b border-black/5 dark:border-white/5 pb-4">
                                        <span className="text-xs uppercase tracking-widest font-bold text-accent">{spec.label}</span>
                                        <span className="text-base font-medium text-neutral-900 dark:text-white text-right">{spec.value}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* INSPIRATION GALLERY */}
            <section className="py-16 md:py-24 bg-neutral-900 border-t border-accent/20">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Installation Gallery</h2>
                    <p className="text-neutral-400">See the 56mm PU Stone profile in various premium architectural settings.</p>
                </div>
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
                    {seriesData.images.slice(0, 4).map((imageSrc, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min((idx % 4) * 0.1, 0.12)}}
                            className="relative aspect-square rounded-2xl overflow-hidden shadow-md group border border-accent/20"
                        >
                            <Image
                                src={imageSrc}
                                alt={`56mm Installation Gallery ${idx + 1}`}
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
