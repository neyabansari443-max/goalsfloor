"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, LayoutGrid, Palette, Droplets } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function PuLeafPage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const parentCategory = categories.find(c => c.id === 'pu-rock-rio');
    const seriesData = parentCategory?.subCategories.find(sub => sub.id === 'pu-leaf');

    if (!seriesData) return null;

    const IconMap = {
        Sparkles: <Sparkles className="w-5 h-5" />,
        LayoutGrid: <LayoutGrid className="w-5 h-5" />,
        Palette: <Palette className="w-5 h-5" />,
        Droplets: <Droplets className="w-5 h-5" />,
    };

    return (
        <main className="min-h-screen bg-[#fdfdfd] dark:bg-[#0a0a0a] font-sans selection:bg-accent selection:text-white pb-12 w-full overflow-x-hidden">

            {/* Top Navigation */}
            <div className="pt-24 md:pt-32 px-4 md:px-8 max-w-[100rem] mx-auto relative z-20 mb-12">
                <Link href="/product/pu-rock-rio" className="inline-flex items-center gap-2 text-neutral-500 hover:text-accent dark:text-neutral-400 dark:hover:text-accent transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide uppercase">Back to PU Rock Rio</span>
                </Link>
            </div>

            {/* ORGANIC HERO */}
            <div className="relative w-full max-w-[100rem] mx-auto px-4 md:px-8 mb-24">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col justify-center relative z-10"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center mb-8 bg-accent/5"
                        >
                            <Sparkles className="w-5 h-5 text-accent" />
                        </motion.div>

                        <h1 className="text-5xl sm:text-7xl font-serif text-neutral-900 dark:text-white leading-[1.1] mb-6 tracking-tight">
                            {seriesData.name}
                        </h1>
                        <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed mb-10">
                            {seriesData.description}
                        </p>

                        <div className="bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 rounded-3xl p-6 md:p-8 flex flex-col gap-6 w-full max-w-md shadow-sm">
                            <span className="text-xs uppercase tracking-widest font-bold text-accent border-b border-black/5 dark:border-white/5 pb-2">Material Data</span>
                            {seriesData.specifications?.map((spec, idx) => (
                                <div key={idx} className="flex justify-between items-center">
                                    <span className="text-sm text-neutral-500">{spec.label}</span>
                                    <span className="text-sm font-medium text-neutral-900 dark:text-white">{spec.value}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.12 }}
                        className="relative h-[60vh] lg:h-[80vh] w-full rounded-t-full rounded-b-[3rem] overflow-hidden border border-accent/20 shadow-2xl"
                    >
                        <Image src={seriesData.images[0]} alt="PU Leaf Fluidity" fill className="object-cover" priority />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </motion.div>
                </div>
            </div>

            {/* BOTANICAL BENEFITS */}
            <section className="py-24 bg-stone-50 dark:bg-[#111111] border-y border-neutral-200 dark:border-white/5 relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none translate-y-1/2 -translate-x-1/2" />

                <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-6">
                            Bring nature indoors. <br /> <span className="text-accent italic font-light">Seamlessly.</span>
                        </h2>
                        <p className="text-lg text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                            {seriesData.longDescription}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {seriesData.benefits?.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: Math.min(0.1 * idx, 0.12)}}
                                className="bg-white dark:bg-[#1a1a1a] rounded-[2.5rem] p-8 md:p-10 border border-neutral-100 dark:border-white/5 hover:border-accent/40 hover:-translate-y-2 transition-all duration-500 shadow-sm hover:shadow-xl group"
                            >
                                <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-[#222] flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform">
                                    {IconMap[benefit.icon]}
                                </div>
                                <h4 className="text-xl font-medium text-neutral-900 dark:text-white mb-3">{benefit.title}</h4>
                                <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">{benefit.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* INSPIRATION GALLERY */}
            <section className="py-16 md:py-24 bg-white dark:bg-[#0a0a0a] border-t border-black/5 dark:border-white/5">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-4">Installation Gallery</h2>
                    <p className="text-neutral-500">See the fluid PU Leaf series in boutique and serene interior spaces.</p>
                </div>
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
                    {seriesData.images.slice(0, 4).map((imageSrc, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min((idx % 4) * 0.1, 0.12)}}
                            className="relative aspect-square rounded-[3rem] overflow-hidden shadow-md group border border-neutral-100 dark:border-white/5"
                        >
                            <Image
                                src={imageSrc}
                                alt={`PU Leaf Installation Gallery ${idx + 1}`}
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
