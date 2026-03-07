"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Layers, Wrench, Palette, ShieldCheck, ChevronDown, ArrowRight } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function PuRockRioPage() {
    useEffect(() => window.scrollTo(0, 0), []);
    const data = categories.find((c) => c.id === "pu-rock-rio");
    const [openFaq, setOpenFaq] = useState(-1);

    if (!data) return null;

    // Collect images for premium showcase
    const mainFallback = data.image || "/placeholder.jpg";
    const heroImage = data.image;
    const galleryImage1 = data.images?.[1] || mainFallback;
    const galleryImage2 = data.images?.[2] || mainFallback;
    const galleryImage3 = data.images?.[3] || mainFallback;

    // Subcategory images
    const sc1_img1 = data.subCategories?.[0]?.images?.[0] || mainFallback;
    const sc2_img1 = data.subCategories?.[1]?.images?.[0] || mainFallback;
    const sc3_img1 = data.subCategories?.[2]?.images?.[0] || mainFallback;

    const IconMap = {
        Layers: <Layers className="w-6 h-6" />,
        Wrench: <Wrench className="w-6 h-6" />,
        Palette: <Palette className="w-6 h-6" />,
        ShieldCheck: <ShieldCheck className="w-6 h-6" />,
    };

    const longDescriptionParts = (data.longDescription || "").split("\n\n").filter(Boolean);

    // JSON-LD Schema
    const seoSchema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        name: data.name,
        image: data.images || [data.image],
        description: data.description,
        brand: {
            "@type": "Brand",
            name: "Goals Floors",
        },
        offers: {
            "@type": "AggregateOffer",
            availability: "https://schema.org/InStock",
            priceCurrency: "INR",
            price: "On Request",
        },
    };

    return (
        <main className="bg-stone-50 dark:bg-[#0a0a0a] text-neutral-900 dark:text-neutral-100 min-h-screen relative selection:bg-accent/40 selection:text-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }} />

            {/* HERO SECTION - Cinematic Full Height */}
            <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden pt-20">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={heroImage}
                        alt={data.name}
                        fill
                        className="object-cover scale-105"
                        priority
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-black/60 dark:bg-black/75 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-50 dark:from-[#0a0a0a] via-transparent to-transparent opacity-100" />
                </div>

                <div className="relative z-10 flex flex-col items-center max-w-5xl px-4 mt-4 md:mt-8 text-center w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="py-2 px-6 rounded-full border border-accent bg-black/30 dark:bg-black/50 backdrop-blur-md mb-4 inline-block text-accent uppercase tracking-[0.2em] text-xs md:text-sm font-bold shadow-xl"
                    >
                        Premium Architectural Stone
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
            </section>

            {/* INTRO PARAGRAPHS - Clean typography */}
            <section className="relative z-20 max-w-4xl mx-auto px-4 py-8 md:py-12 -mt-24 md:-mt-40">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-accent/60 p-5 sm:p-8 md:p-14 rounded-[2rem] shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
                    <div className="space-y-6 text-lg md:text-xl text-neutral-900 dark:text-neutral-200 font-light leading-relaxed">
                        {longDescriptionParts.map((part, idx) => (
                            <p key={idx}>{part}</p>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* BENEFITS STAGGERED GRID */}
            <section className="max-w-[90rem] mx-auto px-4 md:px-8 py-8 md:py-12">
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
                            <div className="absolute top-6 right-6 text-stone-400 dark:text-stone-500 group-hover:text-accent transition-colors z-10 scale-125">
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

            {/* ART GALLERY SHOWCASE - Asymmetrical Scroll Parallax */}
            <section className="py-8 md:py-12 relative overflow-hidden bg-stone-100/50 dark:bg-[#0d0d0d]">
                <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
                <div className="max-w-[90rem] mx-auto px-4 md:px-8">
                    <div className="mb-8 md:mb-12">
                        <motion.h2
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-serif text-neutral-900 dark:text-white mb-4"
                        >
                            Visual Gallery
                        </motion.h2>
                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            whileInView={{ opacity: 1, width: "100px" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="h-1 bg-accent rounded-full"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 h-auto md:h-[400px]">
                        {/* Large Main Feature */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6 }}
                            className="md:col-span-8 md:row-span-2 relative h-[400px] md:h-full rounded-[2rem] overflow-hidden group shadow-lg"
                        >
                            <Image src={galleryImage1} alt="PU Rock feature 1" fill className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" sizes="(max-width: 768px) 100vw, 66vw" />
                            <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
                        </motion.div>

                        {/* Top Right Box */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="md:col-span-4 relative h-[300px] md:h-auto rounded-[2rem] overflow-hidden group shadow-md"
                        >
                            <Image src={galleryImage2} alt="PU Rock detail" fill className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.08]" sizes="(max-width: 768px) 100vw, 33vw" />
                        </motion.div>

                        {/* Bottom Right Box */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="md:col-span-4 relative h-[300px] md:h-auto rounded-[2rem] overflow-hidden group shadow-md"
                        >
                            <Image src={galleryImage3} alt="PU Rock surface" fill className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* SUBCATEGORY PROFILES */}
            {data.subCategories && data.subCategories.length > 0 && (
                <section className="py-8 md:py-12 max-w-[90rem] mx-auto px-4 md:px-8">
                    <div className="text-center mb-8 md:mb-12">
                        <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white">Explore Collections</h2>
                        <p className="text-neutral-500 mt-4">Discover specialized PU Stone profiles tailored for specific architectural needs.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                        {data.subCategories.map((sub, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: Math.min(i * 0.2, 0.12)}}
                            >
                                <Link href={`/product/pu-rock-rio/${sub.id}`} className="block group border border-accent/20 hover:border-accent p-4 md:p-6 rounded-[2rem] transition-all bg-white dark:bg-[#121212] flex flex-col items-center shadow-lg hover:shadow-2xl h-full">
                                    <div className="relative w-full aspect-[4/3] rounded-[1.5rem] overflow-hidden mb-6 shadow-sm">
                                        <Image src={sub.images[0] || mainFallback} alt={sub.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 25vw" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                    <h3 className="text-lg md:text-xl font-medium text-center text-neutral-900 dark:text-white group-hover:text-accent transition-colors flex items-center justify-center gap-2">
                                        {sub.name} <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                    </h3>
                                    <p className="text-xs md:text-sm text-center text-neutral-600 dark:text-neutral-400 mt-3 line-clamp-3 leading-relaxed flex-grow">
                                        {sub.description || "Premium polyurethane stone profile with ultra-realistic texture and lightweight durability, ideal for modern architectural accents."}
                                    </p>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </section>
            )}

            {/* TECHNICAL & INSTALLATION */}
            <section className="py-8 md:py-12 relative bg-white dark:bg-[#050505] text-neutral-900 dark:text-white border-t border-black/5 dark:border-white/5">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
                <div className="max-w-[90rem] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">

                    {/* Tech Specs */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white dark:bg-white/[0.03] border border-accent/60 shadow-xl dark:shadow-none p-5 sm:p-8 md:p-12 rounded-[2rem] relative overflow-hidden flex flex-col justify-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-serif mb-8 flex items-center gap-4">
                            Specifications
                            <div className="h-[2px] w-16 bg-accent" />
                        </h2>
                        <ul className="space-y-4 md:space-y-6">
                            {data.specifications.map((spec, i) => (
                                <li key={i} className="flex flex-col sm:flex-row sm:items-center py-3 md:py-4 border-b border-black/10 dark:border-white/10 group">
                                    <span className="text-neutral-700 dark:text-neutral-300 w-48 shrink-0 mb-1 sm:mb-0 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors uppercase text-sm tracking-wider">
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
                        className="bg-white dark:bg-white/[0.03] border border-accent/60 shadow-xl dark:shadow-none p-5 sm:p-8 md:p-12 rounded-[2rem] relative overflow-hidden flex flex-col justify-center"
                    >
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
                        <h3 className="text-2xl font-serif mb-6 relative z-10 flex items-center gap-3">
                            <Wrench className="w-6 h-6 text-accent" /> Installation Protocol
                        </h3>
                        <p className="text-neutral-900 dark:text-neutral-200 font-light leading-relaxed relative z-10 text-lg">
                            {data.installationInfo}
                        </p>

                        <div className="mt-12 relative z-10">
                            <span className="inline-block py-1 px-3 border border-accent/30 bg-accent/10 rounded-full text-accent text-xs uppercase tracking-widest font-semibold mb-4">
                                Local SEO
                            </span>
                            <p className="text-neutral-800 dark:text-neutral-300 font-light leading-relaxed italic border-l-2 border-accent/50 pl-4">
                                &quot;{data.localSeo}&quot;
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FREQUENTLY ASKED QUESTIONS */}
            <section className="py-8 md:py-12 max-w-4xl mx-auto px-4 md:px-8">
                <div className="text-center mb-8 md:mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-serif text-neutral-900 dark:text-white mb-4"
                    >
                        Frequently Asked Questions
                    </motion.h2>
                    <p className="text-neutral-500 dark:text-neutral-400">Everything you need to know about PU Rock Rio.</p>
                </div>

                <div className="space-y-4">
                    {data.faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.12)}}
                            className="bg-white dark:bg-[#121212] border border-accent/60 rounded-2xl overflow-hidden shadow-sm"
                        >
                            <button
                                onClick={() => setOpenFaq((prev) => (prev === index ? -1 : index))}
                                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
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
