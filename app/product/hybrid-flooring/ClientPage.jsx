"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Droplets, ShieldCheck, Ruler, Wrench, ArrowRight } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function HybridFlooringPage() {
    useEffect(() => window.scrollTo(0, 0), []);
    const data = categories.find(c => c.id === 'hybrid-flooring');

    if (!data) return null;

    // Keep collection cover as hero and use 3 distinct hybrid gallery images in bento.
    const hybridImages = data.images?.length ? data.images : [data.image];
    const mainImage = data.image || hybridImages[0];
    const subImage1 = hybridImages[0] || data.subCategories[0]?.images[0] || data.image;
    const subImage2 = hybridImages[2] || hybridImages[1] || data.subCategories[0]?.images[1] || data.image;
    const subImage3 = hybridImages[3] || hybridImages[1] || data.subCategories[1]?.images[0] || data.image;

    const IconMap = {
        Droplets: <Droplets className="w-6 h-6" />,
        ShieldCheck: <ShieldCheck className="w-6 h-6" />,
        Ruler: <Ruler className="w-6 h-6" />,
        Wrench: <Wrench className="w-6 h-6" />,
    };

    return (
        <main className="min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-[90rem] mx-auto bg-neutral-50 dark:bg-background text-neutral-900 dark:text-foreground overflow-hidden transition-colors duration-300 relative">
            {/* Global Ambient Glow */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/7 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            {/* THE BENTO GRID LAYOUT */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-16 items-start relative z-10">

                {/* Left Side: Content Box */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="xl:col-span-5 flex flex-col justify-center h-full pt-8"
                >
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ delay: 0.12, duration: 0.6 }}
                        className="text-accent font-bold tracking-widest uppercase text-sm mb-4"
                    >
                        Waterproof Excellence
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ delay: 0.12, duration: 0.6 }}
                        className="text-4xl sm:text-5xl lg:text-7xl font-serif font-medium text-neutral-900 dark:text-white mb-6 leading-tight"
                    >
                        {data.name}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ delay: 0.12, duration: 0.6 }}
                        className="text-lg text-neutral-600 dark:text-neutral-400 mb-10 leading-relaxed font-light"
                    >
                        {data.longDescription}
                    </motion.p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {data.benefits.map((benefit, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: false, margin: "-50px" }}
                                transition={{ delay: Math.min(0.1 + (i * 0.1), 0.12), duration: 0.6 }}
                                className="bg-white dark:bg-white/[0.04] p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-white/10 hover:shadow-md hover:-translate-y-1 transition-all"
                            >
                                <div className="text-accent mb-4">
                                    {IconMap[benefit.icon] || <ShieldCheck className="w-6 h-6" />}
                                </div>
                                <h3 className="font-medium text-neutral-900 dark:text-white mb-2">{benefit.title}</h3>
                                <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{benefit.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Right Side: Visual Bento Box */}
                <div className="xl:col-span-7 grid grid-cols-2 grid-rows-3 gap-4 sm:gap-6 h-[500px] sm:h-[700px] lg:h-[800px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="col-span-2 row-span-1 rounded-[2.5rem] overflow-hidden relative shadow-lg group border border-transparent dark:border-white/10"
                    >
                        <Image src={mainImage} alt={data.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" priority />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: -30 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.1 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
                        className="col-span-1 row-span-1 border border-neutral-200 dark:border-white/10 rounded-[2.5rem] overflow-hidden relative shadow-md group"
                    >
                        <Image src={subImage1} alt="Hybrid Detail 1" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 30 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.1 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
                        className="col-span-1 row-span-1 bg-neutral-900 rounded-[2.5rem] overflow-hidden relative shadow-md p-8 flex flex-col justify-end group border border-transparent dark:border-white/10"
                    >
                        <div className="absolute top-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-[60px] -translate-y-1/2 -translate-x-1/2 pointer-events-none z-10" />
                        <Image src={subImage2} alt="Hybrid Detail 2" fill className="object-cover opacity-80 mix-blend-overlay transition-transform duration-700 group-hover:scale-110 z-0" />
                        <div className="relative z-10">
                            <h3 className="text-white text-2xl font-serif mb-2">SPC Core</h3>
                            <p className="text-white/70 text-sm">Engineered for extreme durability.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.1 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
                        className="col-span-2 row-span-1 rounded-[2.5rem] overflow-hidden relative shadow-lg group border border-transparent dark:border-white/10"
                    >
                        <Image src={subImage3} alt="Hybrid Detail 3" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                    </motion.div>
                </div>
            </div>

            {/* NEW COLLECTIONS SECTION */}
            <div className="mt-24 lg:mt-32 w-full max-w-[100rem] mx-auto z-20 relative">
                <div className="text-center mb-16 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white relative z-10"
                    >
                        Explore Collections
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.12 }}
                        className="text-neutral-500 dark:text-neutral-400 mt-4 relative z-10"
                    >
                        Discover our premium ranges engineered for specific lifestyles.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {data.subCategories?.map((sub, idx) => (
                        <motion.div
                            key={sub.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: Math.min(idx * 0.2, 0.12)}}
                        >
                            <Link href={`/product/hybrid-flooring/${sub.id}`} className="group block relative overflow-hidden rounded-[2.5rem] bg-white dark:bg-[#121212] border border-accent/20 hover:border-accent shadow-xl transition-all h-[280px] sm:h-[400px] lg:h-[500px]">
                                <div className="absolute inset-0 z-0">
                                    <Image src={sub.images[0]} alt={sub.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 transition-opacity group-hover:opacity-90" />
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 z-10 flex flex-col justify-end h-full text-white">
                                    <div className="inline-block px-3 py-1 bg-accent/20 backdrop-blur-md rounded-full text-white text-[10px] sm:text-xs uppercase tracking-widest font-bold mb-3 sm:mb-4 w-max border border-white/10">
                                        Premium Series
                                    </div>
                                    <h3 className="text-2xl sm:text-4xl font-serif mb-2 sm:mb-4 group-hover:text-accent transition-colors">{sub.name}</h3>
                                    <p className="text-white/80 line-clamp-2 md:line-clamp-3 mb-4 sm:mb-8 font-light text-xs sm:text-base leading-relaxed">{sub.description}</p>
                                    <div className="inline-flex items-center gap-2 sm:gap-3 text-accent font-bold uppercase tracking-widest text-[10px] sm:text-sm bg-white/10 w-max px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:bg-white/20 transition-colors backdrop-blur-md mt-auto">
                                        Explore Series <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-2 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Bottom Section: Full Width Specifications */}
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mt-24 lg:mt-32 bg-white dark:bg-white/[0.03] rounded-[3rem] p-8 md:p-16 shadow-xl border border-neutral-100 dark:border-white/10 relative overflow-hidden"
            >
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[100px] translate-y-1/3 translate-x-1/3 pointer-events-none" />
                <div className="text-center mb-12 relative z-10">
                    <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 dark:text-white">Technical Specifications</h2>
                </div>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-white/10">
                    {data.specifications.map((spec, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ delay: Math.min(0.1 + (index * 0.1), 0.12)}}
                            className="pt-4 md:pt-0 text-center px-4"
                        >
                            <span className="block text-sm text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-2">{spec.label}</span>
                            <span className="block text-lg font-medium text-neutral-900 dark:text-white">{spec.value}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* SEO & Installation Information */}
            <div className="mt-24 lg:mt-32 max-w-[80rem] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                {/* Installation Guide */}
                <motion.div
                    initial={{ opacity: 0, x: -50, rotate: -2 }}
                    whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="bg-neutral-900 dark:bg-white/[0.03] border border-transparent dark:border-white/10 text-white p-8 md:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <h2 className="text-3xl font-serif mb-6 relative z-10 flex items-center gap-4 text-white">
                        <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.6 }}>
                            <Wrench className="w-8 h-8 text-accent" />
                        </motion.div>
                        Installation Protocol
                    </h2>
                    <p className="text-white/80 leading-relaxed text-lg relative z-10 font-light">
                        {data.installationInfo}
                    </p>
                </motion.div>

                {/* Local SEO & Use Cases */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.12 }}
                    className="flex flex-col justify-center h-full sm:pr-8"
                >
                    <span className="text-accent font-bold tracking-widest uppercase text-xs mb-4">Regional Suitability</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 dark:text-white mb-6">Designed for Northern India</h2>
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-lg font-light border-l-4 border-accent pl-6 py-2">
                        {data.localSeo}
                    </p>
                </motion.div>
            </div>

            {/* Frequently Asked Questions */}
            <div className="mt-24 lg:mt-32 max-w-[50rem] mx-auto text-center">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false }}
                    className="text-accent font-bold tracking-widest uppercase text-xs mb-4 block"
                >
                    Knowledge Base
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    className="text-3xl md:text-4xl lg:text-5xl font-serif text-neutral-900 dark:text-white mb-12"
                >
                    Expert Insights & FAQs
                </motion.h2>

                <div className="space-y-6 text-left">
                    {data.faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="relative overflow-hidden bg-white dark:bg-white/[0.03] p-8 rounded-[2rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-neutral-100/50 dark:border-white/10 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <h3 className="relative z-10 text-xl font-medium text-neutral-900 dark:text-white mb-4">{faq.question}</h3>
                            <p className="relative z-10 text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">{faq.answer}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
