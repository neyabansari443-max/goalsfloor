"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Layers, Wrench, ShieldCheck, Thermometer } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function SixtyMmPuStonePage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const parentCategory = categories.find(c => c.id === 'pu-rock-rio');
    const seriesData = parentCategory?.subCategories.find(sub => sub.id === '60mm-pu-stone');

    if (!seriesData) return null;

    const IconMap = {
        Layers: <Layers className="w-8 h-8" />,
        Wrench: <Wrench className="w-8 h-8" />,
        ShieldCheck: <ShieldCheck className="w-8 h-8" />,
        Thermometer: <Thermometer className="w-8 h-8" />,
    };

    return (
        <main className="min-h-screen bg-neutral-900 border-x-0 sm:border-x-[20px] border-black text-white font-sans selection:bg-accent selection:text-white pb-12 w-full overflow-x-hidden">

            {/* Top Navigation */}
            <div className="pt-24 md:pt-32 px-4 md:px-8 max-w-[100rem] mx-auto relative z-20 mb-8 border-b border-white/10 pb-6">
                <Link href="/product/pu-rock-rio" className="inline-flex items-center gap-2 text-neutral-400 hover:text-accent transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide uppercase">Back to Collection</span>
                </Link>
            </div>

            {/* BRUTALIST HERO */}
            <div className="relative w-full max-w-[100rem] mx-auto px-4 md:px-8 mb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">

                {/* Left Side: Heavy Typography */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-5 flex flex-col justify-end pb-12"
                >
                    <div className="w-16 h-2 bg-accent mb-12" />
                    <h1 className="text-6xl sm:text-8xl font-serif leading-[0.9] mb-8 tracking-tighter uppercase">
                        {seriesData.name}
                    </h1>
                    <p className="text-xl md:text-2xl text-neutral-400 font-light leading-relaxed mb-12">
                        {seriesData.description}
                    </p>
                    <ul className="space-y-6 border-l border-white/20 pl-6">
                        {seriesData.specifications?.map((spec, idx) => (
                            <li key={idx} className="flex flex-col">
                                <span className="text-accent text-xs uppercase tracking-[0.2em] font-bold mb-1">{spec.label}</span>
                                <span className="text-xl font-medium">{spec.value}</span>
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* Right Side: Monolithic Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.12 }}
                    className="lg:col-span-7 h-[60vh] lg:h-[85vh] relative rounded-none border-[12px] border-black shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden"
                >
                    <Image src={seriesData.images[0]} alt="60mm Monolith" fill className="object-cover" priority />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-8 right-8 text-right">
                        <span className="block text-accent text-sm tracking-widest uppercase font-bold mb-1">Impact Rating</span>
                        <span className="block text-4xl font-serif">Extreme</span>
                    </div>
                </motion.div>

            </div>

            {/* MONUMENTAL BENEFITS */}
            <section className="py-24 bg-black border-y border-white/5 relative overflow-hidden">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-4xl mx-auto mb-20"
                    >
                        <h2 className="text-4xl md:text-6xl font-serif mb-6 uppercase tracking-tight text-white">
                            Engineered for <br /> <span className="text-neutral-500">Maximum Impact.</span>
                        </h2>
                        <p className="text-xl text-neutral-400 font-light leading-relaxed">
                            {seriesData.longDescription}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {seriesData.benefits?.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: Math.min(0.1 * idx, 0.12)}}
                                className="bg-neutral-900 border border-white/5 p-10 flex flex-col justify-between h-[350px] group hover:border-accent/40 transition-colors"
                            >
                                <div className="text-neutral-600 group-hover:text-accent transition-colors duration-500">
                                    {IconMap[benefit.icon]}
                                </div>
                                <div>
                                    <h4 className="text-2xl font-serif text-white mb-4">{benefit.title}</h4>
                                    <p className="text-neutral-500 text-sm leading-relaxed">{benefit.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* INSPIRATION GALLERY */}
            <section className="py-16 md:py-24 bg-black border-t border-white/5">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Installation Gallery</h2>
                    <p className="text-neutral-400">See the massive 60mm PU Stone blocks in structural and facade settings.</p>
                </div>
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
                    {seriesData.images.slice(0, 4).map((imageSrc, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min((idx % 4) * 0.1, 0.12)}}
                            className="relative aspect-square rounded-none overflow-hidden shadow-md group border border-white/10"
                        >
                            <Image
                                src={imageSrc}
                                alt={`60mm Installation Gallery ${idx + 1}`}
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
