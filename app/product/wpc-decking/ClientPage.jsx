"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CloudSun, BugOff, Sparkles, ShieldCheck, ChevronDown, Wrench, ArrowRight } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function WPCDeckingPage() {
    useEffect(() => window.scrollTo(0, 0), []);
    const data = categories.find(c => c.id === 'wpc-decking');
    const [openFaq, setOpenFaq] = useState(-1);

    if (!data) return null;

    const longDescriptionParts = data.longDescription.split('\n\n');
    const img1 = data.images[0] || data.image;
    const img2 = data.images[1] || data.image;
    const img3 = data.images[2] || data.image;
    const img4 = data.images[3] || data.image;

    const IconMap = {
        CloudSun: <CloudSun className="w-6 h-6" />,
        BugOff: <BugOff className="w-6 h-6" />,
        Sparkles: <Sparkles className="w-6 h-6" />,
        ShieldCheck: <ShieldCheck className="w-6 h-6" />
    };

    return (
        <main className="min-h-screen bg-stone-50 dark:bg-[#0a0a0a] font-sans selection:bg-accent selection:text-white pb-12">

            {/* HERO SECTION */}
            <div className="relative w-full h-[80vh] min-h-[600px] flex justify-center overflow-hidden items-center">
                <Image
                    src={img1}
                    alt={data.name}
                    fill
                    className="object-cover scale-105 transform origin-center"
                    priority
                />
                <div className="absolute inset-0 bg-black/40 dark:bg-black/60 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-50 dark:from-[#0a0a0a] via-transparent to-transparent opacity-100" />

                <div className="relative z-10 flex flex-col items-center max-w-5xl px-4 mt-4 md:mt-8 text-center w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="py-2 px-6 rounded-full border border-accent bg-black/30 dark:bg-black/50 backdrop-blur-md mb-4 inline-block text-accent uppercase tracking-[0.2em] text-xs md:text-sm font-bold shadow-xl"
                    >
                        Premium Outdoor Solutions
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
                        className="text-5xl sm:text-7xl md:text-8xl font-serif text-neutral-900 dark:text-white uppercase tracking-tight leading-[1]"
                    >
                        {data.name}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
                        className="hidden md:block mt-6 text-lg sm:text-xl text-neutral-800 dark:text-stone-200/90 font-light max-w-2xl leading-relaxed"
                    >
                        {data.description}
                    </motion.p>
                </div>
            </div>

            {/* INTRO ZIG-ZAG 1 (Text Left, Image Right) */}
            <section className="relative z-20 max-w-[90rem] mx-auto px-4 py-8 md:py-12 -mt-24 md:-mt-40">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-accent/60 p-6 sm:p-10 md:p-14 rounded-[2rem] shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute -top-32 -left-32 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
                    <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
                        <div className="space-y-6 text-lg md:text-xl text-neutral-900 dark:text-neutral-200 font-light leading-relaxed">
                            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 dark:text-white mb-6">Redefining Outdoor Living</h2>
                            {longDescriptionParts.map((part, idx) => (
                                <p key={idx}>{part}</p>
                            ))}
                        </div>
                        <div className="relative w-full aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg group">
                            <Image src={img2} alt="Decking Application" fill className="object-cover group-hover:scale-105 transition-transform duration-[1.5s]" />
                            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* BENEFITS STAGGERED GRID */}
            <section className="max-w-[90rem] mx-auto px-4 md:px-8 py-8 md:py-16">
                <div className="text-center mb-10 md:mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white"
                    >
                        Enduring Features
                    </motion.h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                    {data.benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: Math.min(index * 0.15, 0.12), ease: "easeOut" }}
                            className="group relative bg-white dark:bg-[#121212] rounded-[2rem] p-6 md:p-8 border border-accent/60 overflow-hidden hover:shadow-xl transition-all block min-h-[250px] flex flex-col justify-end"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-stone-200 dark:bg-stone-800 rounded-bl-[100px] transition-transform duration-500 origin-top-right group-hover:scale-110" />
                            <div className="absolute top-6 right-6 text-neutral-400 dark:text-neutral-500 group-hover:text-accent transition-colors z-10 scale-125">
                                {IconMap[benefit.icon] || <ShieldCheck />}
                            </div>
                            <div className="relative z-10 mt-auto">
                                <h3 className="text-xl md:text-2xl font-serif text-neutral-900 dark:text-white mb-3">
                                    {benefit.title}
                                </h3>
                                <p className="text-neutral-800 dark:text-neutral-300 text-sm leading-relaxed">
                                    {benefit.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ZIG-ZAG 2 (Image Left, Text Right) */}
            <section className="max-w-[90rem] mx-auto px-4 md:px-8 py-8 md:py-16">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center"
                >
                    <div className="relative w-full aspect-square md:aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl order-2 lg:order-1 group border border-accent/60">
                        <Image src={img3} alt="Decking Details" fill className="object-cover group-hover:scale-105 transition-transform duration-[2s]" />
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
                    </div>

                    <div className="order-1 lg:order-2">
                        <span className="inline-block py-2 px-4 border border-accent/50 bg-accent/5 dark:bg-accent/10 rounded-full text-accent text-xs uppercase tracking-widest font-semibold mb-6">Built to Last</span>
                        <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-6 leading-tight">Designed for the Elements</h2>
                        <p className="text-lg md:text-xl text-neutral-800 dark:text-neutral-300 font-light leading-relaxed mb-6">
                            Whether facing intense summer heat, monsoon rains, or heavy foot traffic, WPC decking provides an incredibly resilient surface. Its composite core prevents the cracking and warping typically seen in traditional timber.
                        </p>
                        <p className="text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                            Upgrade your terraces, pool decks, and garden pathways with confidence. Enjoy the rich, authentic look of wood without the sanding, oiling, or sealing.
                        </p>
                    </div>
                </motion.div>
            </section>

            {/* TECHNICAL & INSTALLATION */}
            <section className="py-12 md:py-20 relative bg-white dark:bg-[#050505] text-neutral-900 dark:text-white border-y border-black/5 dark:border-white/5 mt-8 md:mt-16">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
                <div className="max-w-[90rem] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">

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
                            {data.specifications.map((spec, i) => (
                                <li key={i} className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-black/10 dark:border-white/10 group">
                                    <span className="text-neutral-700 dark:text-neutral-400 w-48 shrink-0 mb-1 sm:mb-0 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors uppercase text-sm tracking-wider font-medium sm:font-normal">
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
                            <span className="inline-block py-1 px-3 border border-accent/30 bg-accent/10 rounded-full text-accent text-xs uppercase tracking-widest font-semibold mb-4 drop-shadow-sm">
                                Local SEO
                            </span>
                            <p className="text-neutral-800 dark:text-neutral-300 font-light leading-relaxed italic border-l-2 border-accent/50 pl-4">
                                &quot;{data.localSeo}&quot;
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FULL WIDTH SHOWCASE (IMG 4) */}
            <section className="max-w-[90rem] mx-auto px-4 md:px-8 py-8 md:py-16">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden border border-accent/60 shadow-2xl group"
                >
                    <Image src={img4} alt="Decking Enduring Beauty" fill className="object-cover group-hover:scale-105 transition-transform duration-[2s]" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-700" />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white uppercase tracking-widest text-center px-4 drop-shadow-lg opacity-90">
                            Aesthetics That Last
                        </h2>
                    </div>
                </motion.div>
            </section>

            {/* EXPLORE COLLECTIONS */}
            {data.subCategories && data.subCategories.length > 0 && (
                <section className="mt-8 md:mt-20 py-16 md:py-24 border border-black/5 dark:border-white/5 bg-stone-50 dark:bg-[#090909] rounded-[2rem] md:rounded-[3rem] relative z-10 w-full overflow-hidden shadow-sm">
                    <div className="max-w-[100rem] mx-auto px-6 md:px-12">
                        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="text-accent text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Dedicated Subcategories</span>
                                <h2 className="text-4xl md:text-6xl font-serif text-neutral-900 dark:text-white tracking-tighter">
                                    Explore <br className="hidden md:block" /> {data.name} Solutions
                                </h2>
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="text-neutral-600 dark:text-neutral-400 font-light max-w-sm text-sm sm:text-base leading-relaxed"
                            >
                                Extend the durability of your deck to the sky. Discover integrated shade solutions engineered for absolute weather resistance.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            {data.subCategories.map((sub, idx) => (
                                <Link href={`/product/wpc-decking/${sub.id}`} key={idx} className="block group">
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: Math.min(idx * 0.1, 0.12)}}
                                        className="relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden bg-[#111] border border-black/10 dark:border-white/5 shadow-xl"
                                    >
                                        <Image
                                            src={sub.images[0]}
                                            alt={sub.name}
                                            fill
                                            className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-60" />

                                        <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                                            <div className="flex items-end justify-between">
                                                <div>
                                                    <h3 className="text-3xl md:text-4xl font-serif text-white mb-3 group-hover:text-accent transition-colors duration-500">{sub.name}</h3>
                                                    <p className="text-neutral-300 font-light text-sm hidden sm:block max-w-xs">{sub.description}</p>
                                                </div>
                                                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:bg-accent group-hover:border-accent transition-all duration-500 overflow-hidden shrink-0">
                                                    <ArrowRight className="w-5 h-5 text-white transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500" />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* FREQUENTLY ASKED QUESTIONS */}
            <section className="py-8 md:py-16 max-w-4xl mx-auto px-4 md:px-8">
                <div className="text-center mb-8 md:mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-4"
                    >
                        Frequently Asked Questions
                    </motion.h2>
                    <p className="text-neutral-600 dark:text-neutral-400">Everything you need to know about WPC Decking.</p>
                </div>

                <div className="space-y-4">
                    {data.faqs.map((faq, index) => (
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
