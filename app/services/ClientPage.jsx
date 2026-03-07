"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
    Box,
    ChevronDown,
    Compass,
    Ruler,
    ShieldCheck,
    Truck,
    Wrench,
} from "lucide-react";
import { faqItems, processSteps, servicesList } from "../../lib/servicesData";

const serviceIconMap = {
    Compass,
    Ruler,
    Box,
    Wrench,
    Truck,
    ShieldCheck,
};

const comparisonRows = [
    {
        feature: "Technical Consultation",
        supply: "Limited",
        fullService: "Included with expert guidance",
    },
    {
        feature: "Site Measurement",
        supply: "Self-managed",
        fullService: "On-site by team",
    },
    {
        feature: "3D Planning Support",
        supply: "Not available",
        fullService: "Included",
    },
    {
        feature: "Installation Quality Control",
        supply: "Contractor dependent",
        fullService: "Supervised precision workflow",
    },
    {
        feature: "Project Coordination",
        supply: "Client responsibility",
        fullService: "End-to-end managed",
    },
    {
        feature: "After-Sales Assistance",
        supply: "Basic",
        fullService: "Priority support",
    },
];



export default function ServicesPage() {
    const [openFaqIndex, setOpenFaqIndex] = useState(0);
    const [activeStepIndex, setActiveStepIndex] = useState(-1);
    const timelineTrackRef = useRef(null);
    const stepRowRefs = useRef([]);

    const { scrollYProgress } = useScroll({
        target: timelineTrackRef,
        offset: ["start 0.85", "end 0.2"],
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const timelineTrack = timelineTrackRef.current;

        if (!timelineTrack) {
            return;
        }

        const trackHeight = timelineTrack.scrollHeight;
        let currentReached = -1;

        for (let index = 0; index < processSteps.length; index += 1) {
            const row = stepRowRefs.current[index];

            if (!row) {
                continue;
            }

            const nodeCenterOffset = row.offsetTop + 32;
            const triggerPoint = nodeCenterOffset / trackHeight;

            if (latest >= triggerPoint) {
                currentReached = index;
            }
        }

        setActiveStepIndex((prev) => (prev === currentReached ? prev : currentReached));
    });

    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="relative h-screen min-h-[680px] overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1920&auto=format&fit=crop"
                    alt="Premium interior architectural finishes"
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/60" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center">
                    <div className="max-w-3xl">
                        <motion.p
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-accent uppercase tracking-[0.25em] text-xs sm:text-sm mb-4"
                        >
                            Luxury Meets Execution
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 28 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="font-serif text-4xl sm:text-5xl md:text-7xl font-medium leading-[1.05] text-white"
                        >
                            Precision. Speed. Perfection.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="mt-5 sm:mt-7 text-white/80 text-base sm:text-lg md:text-xl max-w-2xl"
                        >
                            Transforming spaces with premium wall & floor solutions.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="mt-9 flex flex-wrap gap-3"
                        >
                            <a
                                href="#core-services"
                                className="px-6 py-3 rounded-full bg-accent text-black font-medium text-sm tracking-wide hover:opacity-90 transition-opacity"
                            >
                                Explore Services
                            </a>
                            <Link
                                href="/contact"
                                className="px-6 py-3 rounded-full border border-white/40 text-white font-medium text-sm tracking-wide hover:bg-white/10 transition-colors"
                            >
                                Book a Consultation
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section id="core-services" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
                <div className="flex items-end justify-between gap-5 mb-10">
                    <div>
                        <p className="text-accent uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">Core Services</p>
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">Built for Zero Guesswork</h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                    {servicesList.map((service, index) => {
                        const Icon = serviceIconMap[service.icon] || Box;

                        return (
                            <motion.article
                                key={service.title}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.12)}}
                                className="group rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-6 sm:p-7 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_0_0_1px_rgba(212,175,55,0.3)] transition-all duration-300"
                            >
                                <div className="w-12 h-12 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-accent mb-5">
                                    <Icon size={22} />
                                </div>
                                <h3 className="text-xl font-medium mb-2">{service.title}</h3>
                                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">{service.description}</p>
                            </motion.article>
                        );
                    })}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-stretch">
                    <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-gradient-to-br from-black/[0.03] to-transparent dark:from-white/[0.02] p-4 sm:p-6">
                        <div className="relative h-full min-h-[260px] sm:min-h-[360px] rounded-2xl border border-black/15 dark:border-white/15 overflow-hidden">
                            <Image
                                src="/images/team/goals-floors-installation-team-m6LbyPM16rTe5wDg.avif"
                                alt="Goals Floors Installation Team"
                                fill
                                sizes="(min-width: 1024px) 50vw, 100vw"
                                className="object-cover"
                            />
                        </div>
                    </div>

                    <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-6 sm:p-10 flex flex-col justify-center">
                        <p className="text-accent uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">Team & Legacy</p>
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight">Our hands build your dreams.</h2>
                        <p className="mt-5 text-foreground/75 leading-relaxed text-sm sm:text-base">
                            Goals Floors combines decades of material understanding with on-ground execution discipline. Our team collaborates with homeowners,
                            architects, and contractors to translate intent into flawless finished spaces.
                        </p>
                        <p className="mt-4 text-foreground/75 leading-relaxed text-sm sm:text-base">
                            From first recommendation to final handover, every stage is engineered for durability, aesthetics, and speed.
                        </p>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
                <div className="mb-10">
                    <p className="text-accent uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">Execution Roadmap</p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">From First Call to Final Look</h2>
                </div>

                <div ref={timelineTrackRef} className="relative pl-10 sm:pl-12 md:pl-0 md:max-w-4xl md:mx-auto">
                    <div className="absolute left-[-12px] sm:left-[-8px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-black/10 dark:bg-white/15" />
                    <motion.div
                        style={{ scaleY: scrollYProgress }}
                        className="absolute left-[-12px] sm:left-[-8px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 origin-top w-[2px] bg-accent"
                    />

                    <div className="space-y-8 sm:space-y-10 md:space-y-14">
                        {processSteps.map((item, index) => {
                            const isLeft = index % 2 === 0;
                            const isReached = index <= activeStepIndex;
                            const cardColumnClass = isLeft ? "md:col-start-1" : "md:col-start-2";
                            const imageColumnClass = isLeft ? "md:col-start-2" : "md:col-start-1";

                            return (
                                <div
                                    key={item.step}
                                    ref={(element) => {
                                        stepRowRefs.current[index] = element;
                                    }}
                                    className="relative md:grid md:grid-cols-2 md:gap-10 md:grid-flow-dense items-center"
                                >
                                    <div className={`${cardColumnClass} md:row-start-1`}>
                                        <motion.article
                                            initial={{ opacity: 0, y: 28 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, amount: 0.25 }}
                                            transition={{ duration: 0.6 }}
                                            className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] px-5 py-5 sm:px-6 sm:py-6"
                                        >
                                            <p className="text-accent text-xs tracking-[0.2em] mb-2">STEP {item.step}</p>
                                            <h3 className="text-xl sm:text-2xl font-medium mb-2">{item.title}</h3>
                                            <p className="text-foreground/70 text-sm sm:text-base">{item.description}</p>
                                        </motion.article>
                                    </div>

                                    <div className={`hidden md:block ${imageColumnClass} md:row-start-1`}>
                                        <motion.div
                                            initial={false}
                                            animate={
                                                isReached
                                                    ? { opacity: 1, scale: 1, y: 0 }
                                                    : { opacity: 0, scale: 0.92, y: 18 }
                                            }
                                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                            className="relative h-44 lg:h-52 rounded-2xl overflow-hidden border border-accent/35 bg-black/20"
                                        >
                                            <Image
                                                src={item.image}
                                                alt={`${item.title} stage visual`}
                                                fill
                                                sizes="(min-width: 1280px) 380px, (min-width: 768px) 42vw, 100vw"
                                                className="object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
                                        </motion.div>
                                    </div>

                                    <span
                                        className={`absolute left-[-12px] sm:left-[-8px] md:left-1/2 md:-translate-x-1/2 top-6 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${isReached
                                            ? "border-accent bg-accent shadow-[0_0_0_6px_rgba(212,175,55,0.22)]"
                                            : "border-accent/80 bg-background shadow-[0_0_0_4px_rgba(212,175,55,0.1)]"
                                            }`}
                                    >
                                        {isReached && <span className="w-2 h-2 rounded-full border border-black/90" />}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
                <div className="mb-8">
                    <p className="text-accent uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">Supply vs. Turnkey</p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">Choose the Service Depth You Need</h2>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
                    <table className="w-full min-w-[760px] border-collapse bg-white/70 dark:bg-white/[0.02]">
                        <thead>
                            <tr className="text-left">
                                <th className="px-4 sm:px-6 py-4 border-b border-black/10 dark:border-white/10 text-sm sm:text-base">Scope</th>
                                <th className="px-4 sm:px-6 py-4 border-b border-black/10 dark:border-white/10 text-sm sm:text-base">Buying Material Only</th>
                                <th className="px-4 sm:px-6 py-4 border-b border-accent/40 bg-accent/10 text-sm sm:text-base">Goals Floors Full Service</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparisonRows.map((row) => (
                                <tr key={row.feature} className="align-top">
                                    <td className="px-4 sm:px-6 py-4 border-b border-black/10 dark:border-white/10 text-sm sm:text-base font-medium">{row.feature}</td>
                                    <td className="px-4 sm:px-6 py-4 border-b border-black/10 dark:border-white/10 text-sm sm:text-base text-foreground/70">{row.supply}</td>
                                    <td className="px-4 sm:px-6 py-4 border-b border-accent/25 bg-accent/10 text-sm sm:text-base text-foreground">{row.fullService}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
                <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
                    <div className="xl:col-span-3 rounded-3xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-6 sm:p-8">
                        <p className="text-accent uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">FAQ</p>
                        <h2 className="font-serif text-3xl sm:text-4xl mb-8">Common Questions</h2>

                        <div className="space-y-3">
                            {faqItems.map((item, index) => {
                                const isOpen = openFaqIndex === index;

                                return (
                                    <div
                                        key={item.question}
                                        className="rounded-xl border border-black/10 dark:border-white/10 bg-background/60"
                                    >
                                        <button
                                            onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                                            className="w-full px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-left"
                                        >
                                            <span className="font-medium text-sm sm:text-base">{item.question}</span>
                                            <ChevronDown
                                                size={18}
                                                className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                                            />
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.25 }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="px-4 sm:px-5 pb-4 text-foreground/70 text-sm sm:text-base leading-relaxed">
                                                        {item.answer}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="xl:col-span-2 rounded-3xl border border-accent/35 bg-gradient-to-br from-accent/20 to-accent/5 p-6 sm:p-8 flex flex-col justify-between">
                        <div>
                            <p className="text-accent uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">Book Site Visit</p>
                            <h3 className="font-serif text-3xl sm:text-4xl leading-tight mb-4">
                                Ready to transform your space?
                            </h3>
                            <p className="text-foreground/75 text-sm sm:text-base">
                                Discuss your project with our team and get a clear roadmap for material, budget, and execution.
                            </p>
                        </div>

                        <Link
                            href="/contact"
                            className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-medium text-sm tracking-wide hover:opacity-90 transition-opacity"
                        >
                            Book a Site Visit
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
