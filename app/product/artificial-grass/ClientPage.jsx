"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, Sun, Droplets, ShieldCheck, CheckCircle2, ChevronDown } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function ArtificialGrassPage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const data = categories.find((category) => category.id === "artificial-grass");
    const containerRef = useRef(null);
    const [openFaq, setOpenFaq] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -140]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 180]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -220]);
    const y4 = useTransform(scrollYProgress, [0, 1], [0, 90]);

    if (!data) {
        return null;
    }

    const longDescriptionParts = (data.longDescription || "").split("\n\n").filter(Boolean);

    // Use four distinct gallery images from data; fallback safely if any index is missing.
    const mainFallback = data.image || "/placeholder.jpg";
    const img1 = data.images?.[0] || mainFallback;
    const img2 = data.images?.[1] || img1;
    const img3 = data.images?.[2] || img2;
    const img4 = data.images?.[3] || img3;

    const icons = {
        Sparkles: <Sparkles className="w-5 h-5" />,
        Sun: <Sun className="w-5 h-5" />,
        Droplets: <Droplets className="w-5 h-5" />,
        ShieldCheck: <ShieldCheck className="w-5 h-5" />
    };

    const sectionVariants = {
        hidden: { opacity: 0, y: 26 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                staggerChildren: 0.1
            }
        }
    };

    const heroContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.08
            }
        }
    };

    const heroItemVariants = {
        hidden: { opacity: 0, y: 22 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    const benefitCardVariants = {
        hidden: { opacity: 0, y: 20, scale: 0.98 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    const seoSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: data.name,
        description: data.description,
        image: [data.image, ...(data.images || [])],
        brand: {
            "@type": "Brand",
            name: "Goals Floors"
        },
        additionalProperty: (data.specifications || []).map((spec) => ({
            "@type": "PropertyValue",
            name: spec.label,
            value: spec.value
        })),
        areaServed: ["Gurugram", "Delhi NCR"],
        mainEntityOfPage: {
            "@type": "FAQPage",
            mainEntity: (data.faqs || []).map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer
                }
            }))
        }
    };

    return (
        <main ref={containerRef} className="pt-32 pb-28 px-4 md:px-8 max-w-[90rem] mx-auto bg-background text-foreground min-h-screen relative overflow-hidden">
            {/* Global Ambient Glow */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3 pointer-events-none" />

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }} />

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 relative z-10">
                <div className="relative lg:sticky lg:top-28 h-fit flex flex-col justify-center pb-4 lg:pb-24">
                    <motion.div
                        variants={heroContainerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <motion.span variants={heroItemVariants} className="text-green-700 dark:text-green-400 font-bold tracking-wider uppercase text-xs md:text-sm mb-4 block">
                            Evergreen Balcony Transformation
                        </motion.span>
                        <motion.h1 variants={heroItemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-serif mb-7 leading-[1.05]">
                            {data.name}
                        </motion.h1>

                        <motion.div variants={heroItemVariants} className="space-y-5 text-lg text-foreground/75 leading-relaxed">
                            {longDescriptionParts.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </motion.div>

                        <motion.div variants={heroItemVariants} className="mt-10 flex flex-wrap items-center gap-3">
                            <motion.a
                                href="https://wa.me/917217644573"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-zinc-900 font-semibold"
                                whileHover={{ y: -2, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Get Installation Quote
                            </motion.a>
                            <span className="text-sm text-foreground/60">Suitable for Delhi, Gurugram & NCR</span>
                        </motion.div>
                    </motion.div>
                </div>

                <div className="relative h-[760px] lg:h-[900px] min-h-[760px] w-full hidden sm:block overflow-hidden rounded-[3rem] border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]">
                    <motion.div
                        style={{ y: y1 }}
                        initial={{ opacity: 0, scale: 0.9, x: 20 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-10 right-10 w-[300px] h-[300px] rounded-full overflow-hidden shadow-xl border-8 border-background z-20"
                    >
                        <Image src={img1} alt="Artificial grass balcony installation" fill className="object-cover" sizes="300px" />
                    </motion.div>

                    <motion.div
                        style={{ y: y2 }}
                        initial={{ opacity: 0, scale: 0.9, x: -20 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-[260px] left-4 w-[250px] h-[340px] rounded-[3rem] overflow-hidden shadow-2xl z-30"
                    >
                        <Image src={img2} alt="Artificial turf texture" fill className="object-cover" sizes="250px" />
                    </motion.div>

                    <motion.div
                        style={{ y: y3 }}
                        initial={{ opacity: 0, scale: 0.9, y: 18 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-[520px] right-16 w-[180px] h-[180px] rounded-full overflow-hidden shadow-lg border-4 border-background z-10"
                    >
                        <Image src={img3} alt="Pet friendly artificial grass" fill className="object-cover" sizes="200px" />
                    </motion.div>

                    <motion.div
                        style={{ y: y4 }}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-[650px] left-6 w-[360px] h-[210px] rounded-[4rem] overflow-hidden shadow-xl z-40"
                    >
                        <Image src={img4} alt="Outdoor synthetic lawn" fill className="object-cover" sizes="280px" />
                    </motion.div>
                </div>

                <div className="sm:hidden flex flex-col gap-4 mt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative w-full h-[220px] rounded-[2rem] overflow-hidden shadow-lg border-4 border-background"
                    >
                        <Image src={img1} alt="Artificial grass balcony installation" fill className="object-cover" sizes="100vw" />
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.12 }}
                            className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-md"
                        >
                            <Image src={img2} alt="Artificial turf texture" fill className="object-cover" sizes="50vw" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.12 }}
                            className="relative w-full aspect-[4/5] rounded-full overflow-hidden shadow-md border-[6px] border-background"
                        >
                            <Image src={img3} alt="Pet friendly artificial grass" fill className="object-cover" sizes="50vw" />
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.12 }}
                        className="relative w-full h-[180px] rounded-[2rem] overflow-hidden shadow-lg"
                    >
                        <Image src={img4} alt="Outdoor synthetic lawn" fill className="object-cover" sizes="100vw" />
                    </motion.div>
                </div>
            </section>

            <motion.section
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="mt-20 lg:mt-28 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5"
            >
                {(data.benefits || []).map((benefit, index) => (
                    <motion.article
                        key={`${benefit.title}-${index}`}
                        variants={benefitCardVariants}
                        className="rounded-3xl p-5 bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/10"
                    >
                        <div className="w-12 h-12 rounded-full bg-green-50 dark:bg-green-500/15 text-green-700 dark:text-green-300 flex items-center justify-center mb-4">
                            {icons[benefit.icon] || <Sparkles className="w-5 h-5" />}
                        </div>
                        <h2 className="text-xl font-serif mb-2">{benefit.title}</h2>
                        <p className="text-foreground/65 text-sm leading-relaxed">{benefit.desc}</p>
                    </motion.article>
                ))}
            </motion.section>

            <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-20 lg:mt-28 grid grid-cols-1 xl:grid-cols-[1.05fr_0.95fr] gap-8 items-start"
            >
                <div className="rounded-[2rem] overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] relative">
                    <div className="absolute top-0 left-0 w-32 h-32 bg-accent/15 rounded-full blur-[40px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
                    <div className="px-6 py-5 border-b border-black/10 dark:border-white/10 relative z-10">
                        <h2 className="text-3xl font-serif">Technical Specifications</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <tbody>
                                {(data.specifications || []).map((spec, index) => (
                                    <motion.tr
                                        key={`${spec.label}-${index}`}
                                        initial={{ opacity: 0, x: -16 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, amount: 0.6 }}
                                        transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.12)}}
                                        className={index % 2 === 0 ? "bg-black/[0.02] dark:bg-white/[0.02]" : ""}
                                    >
                                        <td className="px-6 py-4 text-foreground/60 border-b border-black/10 dark:border-white/10">{spec.label}</td>
                                        <td className="px-6 py-4 text-right font-semibold border-b border-black/10 dark:border-white/10">{spec.value}</td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] p-6 md:p-8">
                    <h2 className="text-3xl font-serif mb-4">Installation Workflow</h2>
                    <p className="text-foreground/70 leading-relaxed mb-6">{data.installationInfo}</p>

                    <div className="space-y-3">
                        {[
                            "Site leveling and drainage slope preparation",
                            "Base layer compaction or adhesive-ready cleaning",
                            "Turf alignment, seam joining, and edge locking",
                            "Fiber brushing and final grooming"
                        ].map((step, index) => (
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, x: -16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.12)}}
                                className="flex items-start gap-3 text-foreground/75 text-sm"
                            >
                                <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-600 dark:text-green-400" />
                                <span>{step}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-20 lg:mt-28 rounded-[2rem] border border-black/10 dark:border-white/10 bg-gradient-to-r from-green-100/60 to-emerald-100/40 dark:from-green-500/10 dark:to-emerald-500/10 p-7 md:p-10"
            >
                <h2 className="text-3xl md:text-4xl font-serif mb-4">Why Delhi NCR Prefers Artificial Grass</h2>
                <p className="text-lg text-foreground/75 leading-relaxed max-w-4xl">{data.localSeo}</p>
                <div className="mt-6 h-16 opacity-70">
                    <svg viewBox="0 0 800 120" className="w-full h-full" aria-hidden="true">
                        <path
                            d="M0,80 C120,30 220,110 340,70 C470,25 560,95 690,60 C740,48 770,40 800,45"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-green-700/60 dark:text-green-300/40"
                        />
                        <path
                            d="M0,98 C130,60 250,118 365,88 C495,52 620,108 800,75"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            className="text-green-700/40 dark:text-green-300/30"
                        />
                    </svg>
                </div>
            </motion.section>

            <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-20 lg:mt-28"
            >
                <div className="mb-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-serif mb-3">Frequently Asked Questions</h2>
                    <p className="text-foreground/65">Everything customers ask before balcony or landscape turf installation.</p>
                </div>

                <div className="max-w-4xl mx-auto space-y-3">
                    {(data.faqs || []).map((faq, index) => (
                        <motion.div
                            key={`${faq.question}-${index}`}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.12)}}
                            className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] overflow-hidden relative group"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/20 rounded-full blur-[30px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-1/2 translate-x-1/2" />
                            <button
                                onClick={() => setOpenFaq((prev) => (prev === index ? -1 : index))}
                                className="w-full px-5 md:px-6 py-4 text-left flex items-center justify-between gap-4 relative z-10"
                            >
                                <span className="font-medium">{faq.question}</span>
                                <ChevronDown className={`w-5 h-5 text-foreground/55 transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                            </button>
                            <AnimatePresence initial={false}>
                                {openFaq === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.25 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-5 md:px-6 pb-5 border-t border-black/10 dark:border-white/10 text-foreground/70 leading-relaxed pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </motion.section>
        </main>
    );
}
