"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Building, CloudSun, Shield, LayoutGrid, ChevronDown, CheckCircle2 } from "lucide-react";
import { categories } from "@/lib/collectionsData";



export default function WPCExteriorLouverPage() {
    useEffect(() => window.scrollTo(0, 0), []);

    const [openFaqIndex, setOpenFaqIndex] = useState(0);
    const data = categories.find((category) => category.id === "wpc-exterior-louver");

    if (!data) {
        return null;
    }

    const fallback = data.image || "/placeholder.jpg";
    const imageSet = [
        data.images?.[0] || fallback,
        data.images?.[1] || fallback,
        data.images?.[2] || fallback,
        data.subCategories?.[0]?.images?.[0] || fallback,
        data.image || fallback
    ];
    const descriptionParts = (data.longDescription || "").split("\n\n").filter(Boolean);

    const icons = {
        Building: <Building className="w-6 h-6" />,
        CloudSun: <CloudSun className="w-6 h-6" />,
        Shield: <Shield className="w-6 h-6" />,
        LayoutGrid: <LayoutGrid className="w-6 h-6" />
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
        <main className="min-h-screen pt-28 md:pt-32 pb-28 px-4 md:px-8 max-w-[92rem] mx-auto bg-background text-zinc-900 dark:text-foreground relative overflow-hidden">
            <div className="absolute -top-24 -left-16 w-[500px] h-[500px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }} />

            <section className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                <div className="xl:col-span-7 rounded-[2.4rem] border border-accent/60 p-4 md:p-5 bg-white/55 dark:bg-black/20 backdrop-blur">
                    <div className="grid grid-cols-2 gap-4 md:gap-5 h-full min-h-[560px]">
                        <motion.div
                            initial={{ opacity: 0, y: 28, rotate: -2 }}
                            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            className="col-span-2 sm:col-span-1 relative rounded-[2rem] overflow-hidden border-2 border-accent/60 min-h-[250px] sm:min-h-[560px]"
                        >
                            <Image src={imageSet[0]} alt="WPC exterior louver facade design" fill className="object-cover" sizes="(max-width: 640px) 100vw, 35vw" priority />
                        </motion.div>

                        <div className="col-span-2 sm:col-span-1 grid grid-rows-2 gap-4 md:gap-5">
                            <motion.div
                                initial={{ opacity: 0, y: -24, rotate: 2 }}
                                whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                                viewport={{ once: false, amount: 0.35 }}
                                transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                                className="relative rounded-full overflow-hidden border-2 border-accent/60 min-h-[170px]"
                            >
                                <Image src={imageSet[1]} alt="Exterior louver corner profile" fill className="object-cover" sizes="(max-width: 640px) 100vw, 30vw" />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 24, rotate: -1 }}
                                whileInView={{ opacity: 1, y: 0, rotate: -1 }}
                                viewport={{ once: false, amount: 0.35 }}
                                transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                                className="relative rounded-[2rem] overflow-hidden border-2 border-accent/60 min-h-[170px]"
                            >
                                <Image src={imageSet[2]} alt="WPC louver premium exterior installation" fill className="object-cover" sizes="(max-width: 640px) 100vw, 30vw" />
                            </motion.div>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="xl:col-span-5 rounded-[2.4rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur flex flex-col justify-between"
                >
                    <div>
                        <span className="text-accent tracking-[0.18em] font-bold uppercase text-xs md:text-sm mb-5 block">
                            Exterior Architectural System
                        </span>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-[1.07] mb-5">{data.name}</h1>
                        <p className="text-zinc-700 dark:text-foreground/75 leading-relaxed mb-5">{data.description}</p>
                        <div className="space-y-4 text-zinc-700 dark:text-foreground/75 leading-relaxed">
                            {descriptionParts.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                            "Facade depth and rhythm",
                            "Heat and weather-ready",
                            "Low upkeep finish",
                            "Premium Delhi NCR elevations"
                        ].map((item) => (
                            <div key={item} className="rounded-xl border border-accent/50 px-3 py-2 text-sm text-zinc-700 dark:text-foreground/80 flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-accent" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </section>

            <section className="relative z-10 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-7 rounded-[2rem] border border-accent/60 p-6 md:p-8 bg-white/60 dark:bg-black/20 backdrop-blur"
                >
                    <h2 className="text-3xl md:text-4xl font-serif mb-6">Why Choose This Louver Range</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {(data.benefits || []).map((benefit, index) => (
                            <motion.div
                                key={benefit.title || index}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.45 }}
                                transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.12), ease: [0.22, 1, 0.36, 1] }}
                                className="rounded-2xl border border-accent/60 p-4 bg-background/60 dark:bg-black/10"
                            >
                                <div className="flex items-start gap-3">
                                    <span className="w-11 h-11 rounded-xl grid place-items-center bg-accent/15 text-accent shrink-0">
                                        {icons[benefit.icon] || <Shield className="w-5 h-5" />}
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-1">{benefit.title}</h3>
                                        <p className="text-zinc-700 dark:text-foreground/75 text-sm leading-relaxed">{benefit.desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-5 rounded-[2rem] border border-accent/60 p-5 bg-white/60 dark:bg-black/20 backdrop-blur"
                >
                    <div className="relative h-[260px] sm:h-[320px] rounded-[1.6rem] overflow-hidden border-2 border-accent/60">
                        <Image src={imageSet[3]} alt="Exterior louver installed image" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                        <div className="relative aspect-[4/3] rounded-[1.2rem] overflow-hidden border-2 border-accent/60">
                            <Image src={imageSet[4]} alt="Louver facade texture preview" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 20vw" />
                        </div>
                        <div className="relative aspect-[4/3] rounded-full overflow-hidden border-2 border-accent/60">
                            <Image src={imageSet[2]} alt="Louver detail cut view" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 20vw" />
                        </div>
                    </div>
                </motion.div>
            </section>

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
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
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
