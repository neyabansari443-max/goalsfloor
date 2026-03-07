"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronDown, CheckCircle2, Droplets, Shield, Sparkles, Wrench } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function InteriorWallPanelPage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const data = categories.find((category) => category.id === "interior-wall-panel");
    const containerRef = useRef(null);
    const [openFaqIndex, setOpenFaqIndex] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -90]);
    const y4 = useTransform(scrollYProgress, [0, 1], [0, 110]);

    const smoothY1 = useSpring(y1, { stiffness: 85, damping: 24, mass: 0.35 });
    const smoothY2 = useSpring(y2, { stiffness: 85, damping: 24, mass: 0.35 });
    const smoothY3 = useSpring(y3, { stiffness: 85, damping: 24, mass: 0.35 });
    const smoothY4 = useSpring(y4, { stiffness: 85, damping: 24, mass: 0.35 });

    if (!data) {
        return null;
    }

    const longDescriptionParts = (data.longDescription || "").split("\n\n").filter(Boolean);
    const mainFallback = data.image || "/placeholder.jpg";
    const imageSet = [
        data.images?.[0] || mainFallback,
        data.images?.[1] || mainFallback,
        data.images?.[2] || mainFallback,
        data.images?.[3] || mainFallback,
        data.images?.[4] || mainFallback
    ];
    const accentThumbs = [imageSet[4] || imageSet[0], imageSet[2] || imageSet[0], imageSet[1] || imageSet[0]];

    const icons = {
        Sparkles: <Sparkles className="w-5 h-5" />,
        Droplets: <Droplets className="w-5 h-5" />,
        Shield: <Shield className="w-5 h-5" />,
        Wrench: <Wrench className="w-5 h-5" />
    };

    const sectionContainerVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                staggerChildren: 0.1,
                delayChildren: 0.05
            }
        }
    };

    const sectionItemVariants = {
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

    const cardRevealVariants = {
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
        <main ref={containerRef} className="pt-28 md:pt-32 pb-28 px-4 md:px-8 max-w-[90rem] mx-auto bg-background text-zinc-900 dark:text-foreground min-h-screen relative overflow-hidden">
            <div className="absolute -top-28 -right-16 w-[520px] h-[520px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }} />

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 relative z-10">
                <div className="relative lg:sticky lg:top-28 h-fit flex flex-col justify-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.32 }}
                        variants={sectionContainerVariants}
                    >
                        <motion.span variants={sectionItemVariants} className="text-accent font-bold tracking-wider uppercase text-xs md:text-sm mb-4 block">
                            Signature Interior Finish
                        </motion.span>
                        <motion.h1 variants={sectionItemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-serif mb-6 leading-[1.05]">
                            {data.name}
                        </motion.h1>

                        <motion.p variants={sectionItemVariants} className="text-lg text-zinc-700 dark:text-foreground/75 leading-relaxed mb-5">
                            {data.description}
                        </motion.p>

                        <motion.div variants={sectionItemVariants} className="space-y-4 text-zinc-700 dark:text-foreground/75 leading-relaxed">
                            {longDescriptionParts[0] && <p>{longDescriptionParts[0]}</p>}

                            <div className="flex items-center gap-4 py-1">
                                <div className="relative w-24 h-24 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-accent/60 shadow-md shrink-0">
                                    <Image src={accentThumbs[0]} alt="Wall panel texture sample" fill className="object-cover" sizes="(max-width: 640px) 96px, 80px" />
                                </div>
                                <div className="relative w-32 h-20 sm:w-28 sm:h-16 rounded-[999px] overflow-hidden border-2 border-accent/60 shadow-md shrink-0">
                                    <Image src={accentThumbs[1]} alt="Wall panel profile sample" fill className="object-cover" sizes="(max-width: 640px) 128px, 112px" />
                                </div>
                                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-accent/60 shadow-md shrink-0 hidden sm:block">
                                    <Image src={accentThumbs[2]} alt="Wall panel finish sample" fill className="object-cover" sizes="64px" />
                                </div>
                            </div>

                            {longDescriptionParts.slice(1).map((paragraph, index) => (
                                <p key={index + 1}>{paragraph}</p>
                            ))}
                        </motion.div>

                        <motion.div variants={sectionItemVariants} className="mt-8 flex flex-wrap items-center gap-3">
                            <motion.a
                                href="https://wa.me/917217644573"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-zinc-900 font-semibold"
                                whileHover={{ y: -2, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Get Interior Quote
                            </motion.a>
                            <span className="text-sm text-zinc-700 dark:text-foreground/70">Ideal for Gurugram, Delhi & NCR homes</span>
                        </motion.div>
                    </motion.div>
                </div>

                <div className="hidden sm:block relative h-[760px] lg:h-[900px] min-h-[760px] w-full overflow-hidden rounded-[3rem] border border-accent/60 bg-black/[0.02] dark:bg-white/[0.02]">
                    <motion.div
                        style={{ y: smoothY1 }}
                        initial={{ opacity: 0, scale: 0.92, x: 20 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-8 left-8 w-[44%] h-[42%] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-accent/60 z-30"
                    >
                        <Image src={imageSet[0]} alt="Modern interior wall panel design" fill className="object-cover" sizes="(max-width: 1024px) 40vw, 360px" priority />
                    </motion.div>

                    <motion.div
                        style={{ y: smoothY2 }}
                        initial={{ opacity: 0, scale: 0.92, x: -20 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-20 right-10 w-[38%] h-[30%] rounded-full overflow-hidden shadow-xl border-4 border-accent/60 z-20"
                    >
                        <Image src={imageSet[1]} alt="Premium textured panel profile" fill className="object-cover" sizes="(max-width: 1024px) 30vw, 300px" />
                    </motion.div>

                    <motion.div
                        style={{ y: smoothY3 }}
                        initial={{ opacity: 0, scale: 0.92, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-[220px] left-16 w-[34%] h-[34%] rounded-full overflow-hidden shadow-xl border-4 border-accent/60 z-10"
                    >
                        <Image src={imageSet[2]} alt="Designer fluted wall panel" fill className="object-cover" sizes="(max-width: 1024px) 28vw, 260px" />
                    </motion.div>

                    <motion.div
                        style={{ y: smoothY4 }}
                        initial={{ opacity: 0, scale: 0.92, y: 24 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-8 right-8 w-[62%] h-[30%] rounded-[3.5rem] overflow-hidden shadow-2xl border-4 border-accent/60 z-40"
                    >
                        <Image src={imageSet[3]} alt="Interior wall panel installed view" fill className="object-cover" sizes="(max-width: 1024px) 48vw, 460px" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, amount: 0.45 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-background/90 border border-accent/60 text-sm font-medium backdrop-blur z-50"
                    >
                        Premium Finish Collection
                    </motion.div>
                </div>

                <div className="sm:hidden mt-7 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.45 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full h-[240px] rounded-[2rem] overflow-hidden shadow-lg border-4 border-accent/60"
                    >
                        <Image src={imageSet[0]} alt="Modern interior wall panel design" fill className="object-cover" sizes="100vw" priority />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.45 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full h-[210px] rounded-[2rem] overflow-hidden shadow-lg border-4 border-accent/60"
                    >
                        <Image src={imageSet[1]} alt="Premium textured panel profile" fill className="object-cover" sizes="100vw" />
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                        <motion.div
                            initial={{ opacity: 0, x: -16 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.45 }}
                            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                            className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-md border-4 border-accent/60"
                        >
                            <Image src={imageSet[2]} alt="Designer fluted wall panel" fill className="object-cover" sizes="50vw" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 16 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.45 }}
                            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                            className="relative w-full aspect-[4/5] rounded-full overflow-hidden shadow-md border-[6px] border-accent/60"
                        >
                            <Image src={imageSet[3]} alt="Interior wall panel installed view" fill className="object-cover" sizes="50vw" />
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.45 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full h-[190px] rounded-[2rem] overflow-hidden shadow-lg border-4 border-accent/60"
                    >
                        <Image src={imageSet[4]} alt="White finish wall panel preview" fill className="object-cover" sizes="100vw" />
                    </motion.div>
                </div>
            </section>

            <motion.section
                variants={sectionContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.22 }}
                className="relative z-10 mt-20"
            >
                <h2 className="text-3xl md:text-4xl font-serif mb-8">Why Choose This Panel Range</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(data.benefits || []).map((benefit, index) => (
                        <motion.div
                            key={benefit.title || index}
                            variants={cardRevealVariants}
                            className="rounded-3xl border border-accent/60 p-6 bg-white/50 dark:bg-black/20 backdrop-blur"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <span className="w-10 h-10 rounded-xl grid place-items-center bg-accent/15 text-accent">
                                    {icons[benefit.icon] || <Sparkles className="w-5 h-5" />}
                                </span>
                                <h3 className="text-xl font-semibold">{benefit.title}</h3>
                            </div>
                            <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed">{benefit.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            <section className="relative z-10 mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-[2rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur"
                >
                    <h2 className="text-3xl font-serif mb-5">Specifications</h2>
                    <div className="mb-6 flex items-center gap-4">
                        <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-accent/60 shadow-md shrink-0">
                            <Image src={accentThumbs[1]} alt="Panel specification preview" fill className="object-cover" sizes="80px" />
                        </div>
                        <div className="relative w-28 h-16 rounded-[999px] overflow-hidden border-2 border-accent/60 shadow-md shrink-0">
                            <Image src={accentThumbs[0]} alt="Panel profile closeup" fill className="object-cover" sizes="112px" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        {(data.specifications || []).map((spec, index) => (
                            <div key={spec.label || index} className="flex items-start justify-between gap-4 border-b border-accent/40 pb-3">
                                <span className="text-zinc-700 dark:text-foreground/75">{spec.label}</span>
                                <span className="font-semibold text-right">{spec.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-[2rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur"
                >
                    <h2 className="text-3xl font-serif mb-5">Installation & Local Fit</h2>
                    <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed mb-5">{data.installationInfo}</p>

                    <div className="mb-6 flex items-center gap-4">
                        <div className="relative w-28 h-16 rounded-[999px] overflow-hidden border-2 border-accent/60 shadow-md shrink-0">
                            <Image src={accentThumbs[2]} alt="Installation finish sample" fill className="object-cover" sizes="112px" />
                        </div>
                        <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-accent/60 shadow-md shrink-0">
                            <Image src={accentThumbs[0]} alt="Local project texture sample" fill className="object-cover" sizes="80px" />
                        </div>
                        <div className="relative w-20 h-16 rounded-2xl overflow-hidden border-2 border-accent/60 shadow-md shrink-0 hidden sm:block">
                            <Image src={accentThumbs[1]} alt="Installed panel closeup" fill className="object-cover" sizes="80px" />
                        </div>
                    </div>

                    <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed">{data.localSeo}</p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {["Quick site execution", "Low upkeep finish", "Modern luxury look", "Designed for NCR climate"].map((item) => (
                            <div key={item} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-foreground/80">
                                <CheckCircle2 className="w-4 h-4 text-accent" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </section>

            <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.22 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 mt-20"
            >
                <h2 className="text-3xl md:text-4xl font-serif mb-8">Frequently Asked Questions</h2>

                <div className="space-y-3">
                    {(data.faqs || []).map((faq, index) => (
                        <motion.div
                            key={faq.question || index}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.35 }}
                            transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.12), ease: [0.22, 1, 0.36, 1] }}
                            className="rounded-2xl border border-accent/60 bg-white/60 dark:bg-black/20 backdrop-blur overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                            >
                                <span className="font-medium">{faq.question}</span>
                                <motion.div animate={{ rotate: openFaqIndex === index ? 180 : 0 }} transition={{ duration: 0.25 }}>
                                    <ChevronDown className="w-5 h-5 text-zinc-700 dark:text-foreground/60" />
                                </motion.div>
                            </button>

                            <AnimatePresence>
                                {openFaqIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.28 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="px-5 pb-5 text-zinc-700 dark:text-foreground/75 leading-relaxed border-t border-accent/40 pt-3">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            <section className="relative z-10 mt-16 text-center">
                <motion.a
                    href="https://wa.me/917217644573"
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.8 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center px-8 py-4 rounded-full bg-accent text-zinc-900 font-semibold shadow-lg"
                >
                    Book a Free Site Visit
                </motion.a>
            </section>
        </main>
    );
}
