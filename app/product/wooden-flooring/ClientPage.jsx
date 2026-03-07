"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { TreePine, Footprints, ShieldCheck, Wrench, CheckCircle2, ChevronDown } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function WoodenFlooringPage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const data = categories.find((category) => category.id === "wooden-flooring");
    const [openFaqIndex, setOpenFaqIndex] = useState(0);
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const yOne = useTransform(scrollYProgress, [0, 1], [0, -95]);
    const yTwo = useTransform(scrollYProgress, [0, 1], [0, 115]);
    const yThree = useTransform(scrollYProgress, [0, 1], [0, -75]);

    const smoothOne = useSpring(yOne, { stiffness: 85, damping: 24, mass: 0.35 });
    const smoothTwo = useSpring(yTwo, { stiffness: 85, damping: 24, mass: 0.35 });
    const smoothThree = useSpring(yThree, { stiffness: 85, damping: 24, mass: 0.35 });

    if (!data) {
        return null;
    }

    const fallback = data.image || "/placeholder.jpg";
    const imageSet = [
        data.images?.[0] || fallback,
        data.images?.[1] || fallback,
        data.subCategories?.[0]?.images?.[0] || fallback,
        data.subCategories?.[0]?.images?.[1] || fallback,
        data.image || fallback
    ];
    const longDescriptionParts = (data.longDescription || "").split("\n\n").filter(Boolean);

    const icons = {
        TreePine: <TreePine className="w-5 h-5" />,
        Footprints: <Footprints className="w-5 h-5" />,
        ShieldCheck: <ShieldCheck className="w-5 h-5" />,
        Wrench: <Wrench className="w-5 h-5" />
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
        <main ref={containerRef} className="pt-28 md:pt-32 pb-28 px-4 md:px-8 max-w-[92rem] mx-auto bg-background text-zinc-900 dark:text-foreground min-h-screen relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-[520px] h-[520px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }} />

            <section className="relative z-10 rounded-[2.8rem] border border-accent/60 p-4 md:p-6 bg-white/55 dark:bg-black/20 backdrop-blur">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 min-h-[630px]">
                    <motion.div
                        style={{ y: smoothOne }}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-7 relative rounded-[2.4rem] overflow-hidden border-2 border-accent/60 min-h-[380px]"
                    >
                        <Image src={imageSet[0]} alt="Premium wooden flooring hero view" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 58vw" priority />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                            <span className="inline-flex px-3 py-1 rounded-full border border-accent/70 bg-background/80 text-xs font-semibold tracking-wide mb-4 text-zinc-900">
                                Warm Luxury Flooring
                            </span>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white leading-[1.08]">{data.name}</h1>
                        </div>
                    </motion.div>

                    <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                        <motion.div
                            style={{ y: smoothTwo }}
                            initial={{ opacity: 0, x: 18 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.35 }}
                            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                            className="col-span-2 sm:col-span-1 relative rounded-[2rem] sm:rounded-[2.2rem] overflow-hidden border-2 border-accent/60 min-h-[190px] sm:min-h-[260px]"
                        >
                            <Image src={imageSet[1]} alt="Walnut texture wooden floor" fill className="object-cover" sizes="(max-width: 640px) 100vw, 24vw" />
                        </motion.div>

                        <motion.div
                            style={{ y: smoothThree }}
                            initial={{ opacity: 0, x: 18 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.35 }}
                            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                            className="col-span-2 sm:col-span-1 relative rounded-full overflow-hidden border-2 border-accent/60 min-h-[190px] sm:min-h-[260px]"
                        >
                            <Image src={imageSet[2]} alt="Installed laminate flooring room" fill className="object-cover" sizes="(max-width: 640px) 100vw, 24vw" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.35 }}
                            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                            className="col-span-2 relative rounded-[2rem] overflow-hidden border-2 border-accent/60 min-h-[170px]"
                        >
                            <Image src={imageSet[3]} alt="Majestic wooden flooring closeup" fill className="object-cover" sizes="(max-width: 640px) 100vw, 34vw" />
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="relative z-10 mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-[2rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur"
                >
                    <h2 className="text-3xl md:text-4xl font-serif mb-5">The Collection</h2>
                    <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed mb-5">{data.description}</p>
                    <div className="space-y-4 text-zinc-700 dark:text-foreground/75 leading-relaxed">
                        {longDescriptionParts.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>

                    <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {[imageSet[4], imageSet[1], imageSet[2]].map((src, index) => (
                            <motion.div
                                key={src + index}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.45 }}
                                transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.12), ease: [0.22, 1, 0.36, 1] }}
                                className={`relative border-2 border-accent/60 overflow-hidden ${index === 1 ? "rounded-full aspect-square" : "rounded-[1.4rem] aspect-[4/3]"}`}
                            >
                                <Image src={src} alt={`Wooden flooring inline image ${index + 1}`} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 18vw" />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-[2rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur"
                >
                    <h2 className="text-3xl md:text-4xl font-serif mb-6">Why Choose {data.name}</h2>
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
                                        {icons[benefit.icon] || <ShieldCheck className="w-5 h-5" />}
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-1">{benefit.title}</h3>
                                        <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed text-sm">{benefit.desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 mt-12"
            >
                <div className="rounded-[2.2rem] border border-accent/60 p-4 sm:p-6 bg-white/60 dark:bg-black/20 backdrop-blur">
                    <div className="relative h-[220px] sm:h-[300px] lg:h-[360px] w-full rounded-[1.8rem] overflow-hidden border-2 border-accent/60">
                        <Image src={imageSet[3]} alt="Wooden flooring panoramic installed area" fill className="object-cover" sizes="100vw" />
                    </div>
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {[
                            "Natural luxury appearance",
                            "Comfortable day-to-day feel",
                            "Durable top wear layer",
                            "Quick professional installation"
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-foreground/80 rounded-xl border border-accent/50 px-3 py-2">
                                <CheckCircle2 className="w-4 h-4 text-accent" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.section>

            <section className="relative z-10 mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-[2rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur"
                >
                    <h2 className="text-3xl font-serif mb-5">Specifications</h2>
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
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-[2rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur"
                >
                    <h2 className="text-3xl font-serif mb-5">Installation & Local Fit</h2>
                    <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed mb-4">{data.installationInfo}</p>
                    <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed">{data.localSeo}</p>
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
        </main>
    );
}
