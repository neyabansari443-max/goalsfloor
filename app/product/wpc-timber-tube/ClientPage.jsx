"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Square, LayoutGrid, ShieldCheck, Sparkles, ChevronDown, Wrench, ArrowRight } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function WPCTimberTubePage() {
    useEffect(() => window.scrollTo(0, 0), []);
    const data = categories.find(c => c.id === 'wpc-timber-tube');
    const [openFaq, setOpenFaq] = useState(-1);

    if (!data) return null;

    const longDescriptionParts = data.longDescription.split('\n\n');
    const img1 = data.images[0] || data.image; // Main Hero Right Side
    const img3 = data.images[2] || data.image; // Technical showcase image

    const icons = {
        Square: <Square className="w-6 h-6" />,
        LayoutGrid: <LayoutGrid className="w-6 h-6" />,
        ShieldCheck: <ShieldCheck className="w-6 h-6" />,
        Sparkles: <Sparkles className="w-6 h-6" />
    };

    return (
        <main className="min-h-screen bg-stone-50 dark:bg-[#0a0a0a] font-sans selection:bg-accent selection:text-white pb-12 w-full overflow-x-hidden">

            {/* HERO SECTION: Vertical Split */}
            <div className="relative w-full min-h-[90vh] flex flex-col lg:flex-row pt-24 lg:pt-0 pb-12 lg:pb-0 border-b border-accent/20 overflow-hidden">

                {/* Background ambient glow in dark mode */}
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

                {/* Left: Text Content */}
                <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-20 z-10 relative">
                    <div className="max-w-xl">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-block px-4 py-1.5 rounded-full border border-accent bg-accent/5 dark:bg-accent/10 text-accent text-xs font-bold tracking-[0.2em] uppercase mb-8 shadow-sm backdrop-blur-sm"
                        >
                            Architectural Lines
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="text-4xl sm:text-6xl md:text-7xl font-serif text-neutral-900 dark:text-white leading-[1.1] mb-6 md:mb-8 uppercase tracking-tight break-words"
                        >
                            {data.name}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="text-lg md:text-xl text-neutral-700 dark:text-neutral-300 font-light leading-relaxed mb-10"
                        >
                            {data.description}
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="flex gap-4"
                        >
                            <button onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })} className="px-8 py-4 bg-accent text-white rounded-full font-medium hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20 flex items-center gap-2">
                                View Profiles <ArrowRight className="w-4 h-4" />
                            </button>
                        </motion.div>
                    </div>
                </div>

                {/* Right: Tall Image Showcase */}
                <div className="w-full lg:w-1/2 h-[50vh] min-h-[400px] lg:min-h-[600px] lg:h-[100vh] relative pt-8 lg:mt-0 px-4 lg:px-8 lg:py-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="w-full h-full relative rounded-[3rem] lg:rounded-b-none lg:rounded-[3rem] overflow-hidden shadow-2xl border border-accent/60"
                        style={{ transformOrigin: "top right" }}
                    >
                        <Image src={img1} alt={data.name} fill className="object-cover hover:scale-105 transition-transform duration-[2s]" priority />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end border-b border-white/20 pb-4 text-white/90">
                            <span className="font-serif text-xl">01</span>
                            <span className="text-xs tracking-[0.3em] uppercase">Premium Series</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* LONG DESCRIPTION & BENEFITS: Intersecting Module */}
            <section className="max-w-[100rem] mx-auto px-4 sm:px-8 py-16 md:py-24">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">

                    {/* Left side text block */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-5 space-y-6 text-lg md:text-xl text-neutral-800 dark:text-neutral-300 font-light leading-relaxed pt-8 lg:sticky lg:top-32"
                    >
                        <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 dark:text-white mb-8 border-l-2 border-accent pl-6 bg-white/50 dark:bg-black/50 p-4 rounded-r-3xl border border-y-accent/20 border-r-accent/20 shadow-sm">
                            Redefining Spatial Boundaries
                        </h2>
                        {longDescriptionParts.map((part, idx) => (
                            <p key={idx}>{part}</p>
                        ))}
                    </motion.div>

                    {/* Right side benefits grid (offset) */}
                    <div className="lg:col-span-7 lg:pl-12 grid sm:grid-cols-2 gap-6 mt-8 lg:mt-24">
                        {data.benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: Math.min(index * 0.15, 0.12)}}
                                className="bg-white/80 dark:bg-[#121212]/80 backdrop-blur-xl rounded-[2rem] p-6 sm:p-8 border border-accent/60 shadow-lg hover:shadow-2xl hover:border-accent transition-all group flex flex-col justify-between relative overflow-hidden min-h-[300px] h-auto"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-[100px] transition-transform duration-500 origin-top-right group-hover:scale-125" />
                                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform relative z-10">
                                    {icons[benefit.icon] || <LayoutGrid />}
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-xl font-serif text-neutral-900 dark:text-white mb-3 tracking-wide">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                                        {benefit.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FULL WIDTH / EXPERIENTIAL FEATURE (IMG 3) */}
            <section className="max-w-[100rem] mx-auto px-4 md:px-8 py-16 md:py-24">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full h-[350px] sm:h-[450px] md:h-[600px] rounded-[3rem] overflow-hidden border border-accent/60 shadow-2xl group"
                >
                    <Image src={img3} alt="Tubular Design Feature" fill className="object-cover group-hover:scale-105 transition-transform duration-[2s]" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-700 mix-blend-multiply" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
                        <Square className="w-12 h-12 md:w-16 md:h-16 text-accent mb-6 drop-shadow-lg" />
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white uppercase tracking-wider drop-shadow-2xl mb-4">
                            Visual Continuity
                        </h2>
                        <div className="h-1 w-24 bg-accent rounded-full drop-shadow-md" />
                    </div>
                </motion.div>
            </section>

            {/* TECHNICAL & INSTALLATION */}
            <section className="py-12 md:py-20 relative bg-white dark:bg-[#050505] text-neutral-900 dark:text-white border-y border-black/5 dark:border-white/5 mt-8 md:mt-16 overflow-hidden">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">

                    {/* Tech Specs */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="bg-stone-50/50 dark:bg-white/[0.03] border border-accent/60 shadow-lg dark:shadow-none p-6 sm:p-8 md:p-12 rounded-[2rem] relative overflow-hidden flex flex-col justify-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-serif mb-8 flex items-center gap-4">
                            Specifications
                            <div className="h-[2px] w-16 bg-accent" />
                        </h2>
                        <ul className="space-y-4 md:space-y-6">
                            {data.specifications && data.specifications.map((spec, i) => (
                                <li key={i} className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-black/10 dark:border-white/10 group">
                                    <span className="text-neutral-700 dark:text-neutral-400 w-48 shrink-0 mb-1 sm:mb-0 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors text-sm tracking-wider font-medium sm:font-normal">
                                        {spec.label}
                                    </span>
                                    <span className="text-base md:text-lg font-light text-neutral-900 dark:text-white group-hover:text-accent transition-colors">
                                        {spec.value}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Installation Protocol */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12 }}
                        className="bg-stone-50/50 dark:bg-white/[0.03] border border-accent/60 shadow-lg dark:shadow-none p-6 sm:p-8 md:p-12 rounded-[2rem] relative overflow-hidden flex flex-col justify-center"
                    >
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
                        <h3 className="text-2xl font-serif mb-6 relative z-10 flex items-center gap-3">
                            <Wrench className="w-6 h-6 text-accent" /> Installation Protocol
                        </h3>
                        <p className="text-neutral-900 dark:text-neutral-200 font-light leading-relaxed relative z-10 text-lg">
                            {data.installationInfo}
                        </p>

                        <div className="mt-12 relative z-10">
                            <span className="inline-block py-1 px-3 border border-accent/30 bg-accent/10 rounded-full text-accent text-xs uppercase tracking-widest font-semibold mb-4 drop-shadow-sm backdrop-blur-md">
                                Local SEO
                            </span>
                            <p className="text-neutral-800 dark:text-neutral-300 font-light leading-relaxed italic border-l-2 border-accent/50 pl-4 bg-black/5 dark:bg-white/5 p-4 rounded-r-xl">
                                &quot;{data.localSeo}&quot;
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FREQUENTLY ASKED QUESTIONS */}
            <section className="py-8 md:py-16 max-w-4xl mx-auto px-4 md:px-8">
                <div className="text-center mb-10 md:mb-14">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-4"
                    >
                        Frequently Asked Questions
                    </motion.h2>
                    <p className="text-neutral-600 dark:text-neutral-400">Everything you need to know about WPC Timber Tubes.</p>
                </div>

                <div className="space-y-4">
                    {data.faqs && data.faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.12)}}
                            className="bg-white dark:bg-[#121212] border border-accent/60 rounded-2xl overflow-hidden shadow-sm hover:border-accent transition-colors"
                        >
                            <button
                                onClick={() => setOpenFaq((prev) => (prev === index ? -1 : index))}
                                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                            >
                                <span className="font-medium text-lg text-neutral-900 dark:text-white">{faq.question}</span>
                                <ChevronDown className={`w-5 h-5 text-neutral-400 transition-transform duration-300 ${openFaq === index ? "rotate-180 text-accent" : ""}`} />
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                                <p className="px-6 pb-6 text-neutral-800 dark:text-neutral-300 leading-relaxed font-light">
                                    {faq.answer}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

        </main>
    );
}
