"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, LayoutGrid, ShieldCheck, Feather } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function CharcoalMouldingPage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const parentCategory = categories.find(c => c.id === 'tokyo-moulding');
    const seriesData = parentCategory?.subCategories?.find(sub => sub.id === 'charcoal-moulding');

    if (!seriesData) return null;

    const IconMap = {
        Sparkles: <Sparkles className="w-5 h-5" />,
        LayoutGrid: <LayoutGrid className="w-5 h-5" />,
        ShieldCheck: <ShieldCheck className="w-5 h-5" />,
        Feather: <Feather className="w-5 h-5" />,
    };

    return (
        <main className="min-h-screen bg-[#070707] text-white font-sans selection:bg-accent selection:text-white pb-12 w-full overflow-x-hidden border-x-[1px] border-white/10 md:border-x-[20px] md:border-[#1a1a1a]">

            {/* Top Navigation Frame */}
            <div className="pt-24 md:pt-32 px-4 md:px-12 max-w-[100rem] mx-auto relative z-20 mb-12 border-b border-white/10 pb-6 w-full flex">
                <Link href="/product/tokyo-moulding" className="inline-flex items-center gap-2 text-neutral-400 hover:text-accent transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-xs font-bold tracking-[0.2em] uppercase">Back to Tokyo Moulding</span>
                </Link>
            </div>

            {/* ARCHITECTURAL HERO */}
            <div className="relative w-full max-w-[100rem] mx-auto px-4 md:px-12 mb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center">

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col justify-center pr-0 lg:pr-12 relative z-10"
                >
                    <div className="flex items-center gap-4 mb-10 w-full">
                        <div className="h-[1px] bg-accent/40 flex-grow" />
                        <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold">Profile Series 01</span>
                    </div>

                    <h1 className="text-5xl sm:text-7xl font-serif leading-[1.0] mb-8 tracking-tighter">
                        {seriesData.name}
                    </h1>
                    <p className="text-lg md:text-xl text-neutral-400 font-light leading-relaxed mb-12 border-l-2 border-accent/40 pl-6 py-2">
                        {seriesData.description}
                    </p>

                    <div className="grid grid-cols-2 gap-6 pb-6 border-b border-white/5">
                        {seriesData.specifications?.slice(0, 2).map((spec, idx) => (
                            <div key={idx} className="flex flex-col border-l border-white/10 pl-4">
                                <span className="text-neutral-500 text-[10px] uppercase tracking-widest font-bold mb-1">{spec.label}</span>
                                <span className="text-neutral-100 font-medium text-sm md:text-base">{spec.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.12 }}
                    className="relative h-[65vh] w-full bg-[#111] overflow-hidden group shadow-2xl relative p-6"
                >
                    {/* Linear Framing Aesthetics */}
                    <div className="absolute inset-4 border border-accent/20 transition-all duration-700 group-hover:inset-6 group-hover:border-accent/40 z-20 pointer-events-none" />
                    <div className="absolute inset-8 border border-white/5 transition-all duration-700 group-hover:inset-10 group-hover:border-white/10 z-20 pointer-events-none" />

                    <div className="relative w-full h-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
                        <Image src={seriesData.images[0]} alt="Charcoal Moulding Hero" fill className="object-cover" priority />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                    </div>
                </motion.div>

            </div>

            {/* PRECISION DATA SECTION */}
            <section className="py-24 bg-[#0a0a0a] border-y border-white/5 relative overflow-hidden">
                {/* Background Grid Lines */}
                <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />

                <div className="max-w-[100rem] mx-auto px-4 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-4 flex flex-col justify-center"
                    >
                        <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white leading-tight">
                            Define Your <br /> <span className="italic text-neutral-500 font-light">Boundaries.</span>
                        </h2>
                        <p className="text-neutral-400 font-light leading-relaxed">
                            {seriesData.longDescription}
                        </p>
                    </motion.div>

                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 border border-white/5 p-px">
                        {seriesData.benefits?.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: Math.min(0.1 * idx, 0.12)}}
                                className="bg-[#0f0f0f] border-t-2 border-transparent hover:border-accent p-8 lg:p-12 transition-all group flex flex-col justify-between"
                            >
                                <div className="text-neutral-600 group-hover:text-accent transition-colors duration-500 mb-12">
                                    {IconMap[benefit.icon]}
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium tracking-wide text-white mb-3 uppercase">{benefit.title}</h4>
                                    <p className="text-neutral-500 text-sm leading-relaxed">{benefit.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FULL SPECIFICATION SPREAD */}
            <section className="py-24 max-w-[100rem] mx-auto px-4 md:px-12">
                <div className="flex flex-col md:flex-row items-end justify-between border-b border-white/10 pb-8 mb-16">
                    <h3 className="text-3xl font-serif">Technical Profile Data</h3>
                    <div className="text-accent text-sm font-bold tracking-[0.2em] uppercase mt-4 md:mt-0">Goals Floors SpecSheet</div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                    {seriesData.specifications?.map((spec, idx) => (
                        <div key={idx} className="flex flex-col">
                            <span className="text-neutral-600 dark:text-neutral-400 text-xs uppercase tracking-widest font-bold mb-3 border-b border-white/5 pb-2">{spec.label}</span>
                            <span className="text-neutral-200 font-medium">{spec.value}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* INSPIRATION GALLERY */}
            <section className="py-24 bg-black border-t border-accent/20">
                <div className="max-w-[100rem] mx-auto px-4 md:px-12 text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Installation Gallery</h2>
                    <p className="text-neutral-400 max-w-2xl mx-auto">See the sharp linear framing of Charcoal Mouldings applied across premium residential and hospitality interiors.</p>
                </div>
                <div className="max-w-[100rem] mx-auto px-4 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(8)].map((_, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min((idx % 4) * 0.1, 0.12)}}
                            className="relative aspect-square overflow-hidden shadow-md group border border-white/5"
                        >
                            <Image
                                src={seriesData.images[idx % seriesData.images.length]}
                                alt={`Charcoal Moulding Gallery ${idx + 1}`}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-[1s]"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>
            </section>

        </main>
    );
}
