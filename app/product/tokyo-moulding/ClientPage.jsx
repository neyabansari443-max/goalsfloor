"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { CheckCircle2, Feather, LayoutGrid, Shield, Sparkles, ChevronDown, ArrowRight } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function TokyoMouldingPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const data = categories.find((category) => category.id === "tokyo-moulding");
    const [openFaqIndex, setOpenFaqIndex] = useState(0);
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const yOne = useTransform(scrollYProgress, [0, 1], [0, -120]);
    const yTwo = useTransform(scrollYProgress, [0, 1], [0, 130]);
    const yThree = useTransform(scrollYProgress, [0, 1], [0, -90]);
    const yFour = useTransform(scrollYProgress, [0, 1], [0, 105]);

    const smoothOne = useSpring(yOne, { stiffness: 85, damping: 24, mass: 0.35 });
    const smoothTwo = useSpring(yTwo, { stiffness: 85, damping: 24, mass: 0.35 });
    const smoothThree = useSpring(yThree, { stiffness: 85, damping: 24, mass: 0.35 });
    const smoothFour = useSpring(yFour, { stiffness: 85, damping: 24, mass: 0.35 });

    if (!data) {
        return null;
    }

    const longDescriptionParts = (data.longDescription || "").split("\n\n").filter(Boolean);
    const fallback = data.image || "/placeholder.jpg";
    const imageSet = [
        data.images?.[0] || fallback,
        data.images?.[1] || fallback,
        data.images?.[2] || fallback,
        data.images?.[3] || fallback,
        data.subCategories?.[0]?.images?.[0] || fallback
    ];
    const inlineThumbs = [imageSet[4] || imageSet[0], imageSet[2] || imageSet[0], imageSet[1] || imageSet[0]];

    const icons = {
        Sparkles: <Sparkles className="w-5 h-5" />,
        LayoutGrid: <LayoutGrid className="w-5 h-5" />,
        Feather: <Feather className="w-5 h-5" />,
        Shield: <Shield className="w-5 h-5" />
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
            <div className="absolute -top-28 -left-20 w-[500px] h-[500px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }} />

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 relative z-10">
                <div className="relative lg:sticky lg:top-28 h-fit flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="text-accent font-bold tracking-wider uppercase text-xs md:text-sm mb-4 block">
                            Premium Decorative Profile System
                        </span>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif mb-6 leading-[1.05]">{data.name}</h1>

                        <p className="text-lg text-zinc-700 dark:text-foreground/75 leading-relaxed mb-5">{data.description}</p>

                        <div className="space-y-4 text-zinc-700 dark:text-foreground/75 leading-relaxed">
                            {longDescriptionParts[0] && <p>{longDescriptionParts[0]}</p>}

                            <div className="flex items-center gap-4 py-1">
                                <div className="relative w-24 h-24 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-accent/60 shadow-md shrink-0">
                                    <Image src={inlineThumbs[0]} alt="Tokyo moulding detail sample" fill className="object-cover" sizes="(max-width: 640px) 96px, 80px" />
                                </div>
                                <div className="relative w-32 h-20 sm:w-28 sm:h-16 rounded-[999px] overflow-hidden border-2 border-accent/60 shadow-md shrink-0">
                                    <Image src={inlineThumbs[1]} alt="Decorative profile closeup" fill className="object-cover" sizes="(max-width: 640px) 128px, 112px" />
                                </div>
                                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-accent/60 shadow-md shrink-0 hidden sm:block">
                                    <Image src={inlineThumbs[2]} alt="Charcoal moulding texture" fill className="object-cover" sizes="64px" />
                                </div>
                            </div>

                            {longDescriptionParts.slice(1).map((paragraph, index) => (
                                <p key={index + 1}>{paragraph}</p>
                            ))}
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <motion.a
                                href="https://wa.me/917217644573"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-zinc-900 font-semibold"
                                whileHover={{ y: -2, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Get Moulding Quote
                            </motion.a>
                            <span className="text-sm text-zinc-700 dark:text-foreground/70">Trusted across Gurugram, Delhi & NCR interiors</span>
                        </div>
                    </motion.div>
                </div>

                <div className="hidden sm:block relative h-[760px] lg:h-[900px] min-h-[760px] w-full overflow-hidden rounded-[3rem] border border-accent/60 bg-black/[0.02] dark:bg-white/[0.02]">
                    <motion.div
                        style={{ y: smoothOne }}
                        initial={{ opacity: 0, scale: 0.92, x: 20 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-8 left-8 w-[44%] h-[42%] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-accent/60 z-30"
                    >
                        <Image src={imageSet[0]} alt="Tokyo moulding main design" fill className="object-cover" sizes="(max-width: 1024px) 40vw, 360px" priority />
                    </motion.div>

                    <motion.div
                        style={{ y: smoothTwo }}
                        initial={{ opacity: 0, scale: 0.92, x: -20 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-20 right-10 w-[38%] h-[30%] rounded-full overflow-hidden shadow-xl border-4 border-accent/60 z-20"
                    >
                        <Image src={imageSet[1]} alt="Premium moulding charcoal finish" fill className="object-cover" sizes="(max-width: 1024px) 30vw, 300px" />
                    </motion.div>

                    <motion.div
                        style={{ y: smoothThree }}
                        initial={{ opacity: 0, scale: 0.92, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-[220px] left-16 w-[34%] h-[34%] rounded-full overflow-hidden shadow-xl border-4 border-accent/60 z-10"
                    >
                        <Image src={imageSet[2]} alt="Modern wall frame profile view" fill className="object-cover" sizes="(max-width: 1024px) 28vw, 260px" />
                    </motion.div>

                    <motion.div
                        style={{ y: smoothFour }}
                        initial={{ opacity: 0, scale: 0.92, y: 24 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-8 right-8 w-[62%] h-[30%] rounded-[3.5rem] overflow-hidden shadow-2xl border-4 border-accent/60 z-40"
                    >
                        <Image src={imageSet[3]} alt="Tokyo moulding installed premium room" fill className="object-cover" sizes="(max-width: 1024px) 48vw, 460px" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, amount: 0.45 }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-background/90 border border-accent/60 text-sm font-medium backdrop-blur z-50"
                    >
                        Signature Wall Detailing
                    </motion.div>
                </div>

                <div className="sm:hidden mt-7 space-y-4">
                    {[0, 1, 2, 3].map((index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.45 }}
                            transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.12), ease: [0.22, 1, 0.36, 1] }}
                            className={`relative w-full ${index === 2 ? "h-[210px] rounded-full" : "h-[230px] rounded-[2rem]"} overflow-hidden shadow-lg border-4 border-accent/60`}
                        >
                            <Image src={imageSet[index]} alt={`Tokyo moulding visual ${index + 1}`} fill className="object-cover" sizes="100vw" priority={index === 0} />
                        </motion.div>
                    ))}
                </div>
            </section>

            <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
                <div className="rounded-[2rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur">
                    <h2 className="text-3xl font-serif mb-5">Why Choose {data.name}</h2>
                    <div className="space-y-4">
                        {(data.benefits || []).map((benefit, index) => (
                            <motion.div
                                key={benefit.title || index}
                                initial={{ opacity: 0, x: 14 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, amount: 0.45 }}
                                transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.12), ease: [0.22, 1, 0.36, 1] }}
                                className="rounded-2xl border border-accent/60 p-4 bg-background/60 dark:bg-black/10"
                            >
                                <div className="flex items-start gap-3">
                                    <span className="w-10 h-10 rounded-xl grid place-items-center bg-accent/15 text-accent shrink-0">
                                        {icons[benefit.icon] || <Sparkles className="w-5 h-5" />}
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-1">{benefit.title}</h3>
                                        <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed text-sm">{benefit.desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="rounded-[2rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur">
                    <h2 className="text-3xl font-serif mb-5">Specifications</h2>
                    <div className="mb-6 relative w-full h-44 rounded-[1.5rem] border border-accent/60 overflow-hidden">
                        <Image src={imageSet[4]} alt="Tokyo moulding specification texture" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 560px" />
                    </div>
                    <div className="space-y-4">
                        {(data.specifications || []).map((spec, index) => (
                            <div key={spec.label || index} className="flex items-start justify-between gap-4 border-b border-accent/40 pb-3">
                                <span className="text-zinc-700 dark:text-foreground/75">{spec.label}</span>
                                <span className="font-semibold text-right">{spec.value}</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed mt-6">{data.installationInfo}</p>
                    <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed mt-4">{data.localSeo}</p>
                </div>
            </motion.section>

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
                                    Explore <br className="hidden md:block" /> {data.name} Collections
                                </h2>
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="text-neutral-600 dark:text-neutral-400 font-light max-w-sm text-sm sm:text-base leading-relaxed"
                            >
                                Refined geometries and elegant profiles designed to frame and structure your most ambitious interior spaces.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            {data.subCategories.map((sub, idx) => (
                                <Link href={`/product/tokyo-moulding/${sub.id}`} key={idx} className="block group">
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: Math.min(idx * 0.1, 0.12)}}
                                        className="relative h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden bg-[#111] border border-white/5"
                                    >
                                        <Image
                                            src={sub.images[0]}
                                            alt={sub.name}
                                            fill
                                            className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-80" />

                                        <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                                            <div className="flex items-end justify-between">
                                                <div>
                                                    <h3 className="text-3xl md:text-4xl font-serif text-white mb-3 group-hover:text-accent transition-colors duration-500">{sub.name}</h3>
                                                    <p className="text-neutral-400 font-light text-sm hidden sm:block max-w-xs">{sub.description}</p>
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
                                className="w-full flex items-center justify-between text-left px-5 py-4"
                                onClick={() => setOpenFaqIndex((prev) => (prev === index ? -1 : index))}
                                aria-expanded={openFaqIndex === index}
                            >
                                <span className="font-medium pr-4">{faq.question}</span>
                                <ChevronDown className={`w-5 h-5 text-accent transition-transform ${openFaqIndex === index ? "rotate-180" : "rotate-0"}`} />
                            </button>

                            <AnimatePresence initial={false}>
                                {openFaqIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-5 pb-5 text-zinc-700 dark:text-foreground/75 leading-relaxed border-t border-accent/40 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 mt-20"
            >
                <div className="rounded-[2.2rem] border border-accent/60 p-4 sm:p-6 bg-white/60 dark:bg-black/20 backdrop-blur">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {[imageSet[0], imageSet[4], imageSet[2], imageSet[1]].map((src, index) => (
                            <motion.div
                                key={src + index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.45 }}
                                transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.12), ease: [0.22, 1, 0.36, 1] }}
                                className={`relative overflow-hidden border-2 border-accent/60 ${index % 2 === 0 ? "rounded-[2rem] aspect-[4/5]" : "rounded-full aspect-square"}`}
                            >
                                <Image src={src} alt={`Tokyo moulding gallery ${index + 1}`} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
                            </motion.div>
                        ))}
                    </div>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {[
                            "Premium frame detailing",
                            "Designer-ready profile options",
                            "Fast, low-mess installation",
                            "Elegant Gurgaon/Delhi projects"
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-foreground/80 rounded-xl border border-accent/50 px-3 py-2">
                                <CheckCircle2 className="w-4 h-4 text-accent" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.section>
        </main>
    );
}
