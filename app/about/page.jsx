import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock3, Layers3, Truck, Users } from "lucide-react";
import Reveal from "../../components/Reveal";

const stats = [
    { label: "Years of Experience", value: "19+" },
    { label: "Happy Customers", value: "25K+" },
    { label: "Architects & Designers", value: "1.2K+" },
    { label: "Curated Products", value: "2,500+" },
];

const offerings = [
    "Wooden & laminate flooring",
    "WPC and PVC wall and ceiling panels",
    "Exterior louvers and HPL sheets",
    "Mouldings, profiles, and accessory systems",
    "Artificial grass and exterior decor materials",
    "Consultation-to-installation project support",
];

const differentiators = [
    {
        icon: Clock3,
        title: "Since 2005",
        description: "Nearly two decades of execution experience across residential and commercial spaces.",
    },
    {
        icon: Truck,
        title: "Fast Local Fulfilment",
        description: "Rapid dispatch and strong availability in Gurugram and Delhi NCR for time-sensitive projects.",
    },
    {
        icon: Layers3,
        title: "Complete Surface Solutions",
        description: "Interior and exterior material options under one roof for cohesive design outcomes.",
    },
    {
        icon: Users,
        title: "Professional Trust",
        description: "Preferred by homeowners, architects, interior designers, contractors, and builders.",
    },
];

export const metadata = {
    title: "About Us | Goals Floors",
    description: "Discover the Goals Floors journey, expertise, and commitment to premium flooring, charcoal louvers, and WPC panels in Gurugram, Delhi NCR.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background text-foreground pt-24 sm:pt-28 md:pt-32 pb-14 sm:pb-20">
            <section className="max-w-7xl mx-auto px-4 sm:px-6">
                <Reveal className="relative overflow-hidden rounded-3xl border border-black/10 dark:border-white/10 bg-[linear-gradient(120deg,rgba(212,175,55,0.12),transparent_40%),linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0.72))] dark:bg-[linear-gradient(120deg,rgba(212,175,55,0.14),transparent_45%),linear-gradient(180deg,rgba(18,18,18,0.85),rgba(18,18,18,0.85))] p-7 sm:p-10 md:p-14">
                    <p className="text-[#D4AF37] uppercase tracking-[0.24em] text-xs sm:text-sm mb-4">About Goals Floors</p>
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-tight max-w-4xl">
                        Trusted Surface Partner For Inspired Spaces Since 2005
                    </h1>
                    <p className="mt-5 text-foreground/75 max-w-3xl text-sm sm:text-base md:text-lg leading-relaxed">
                        Goals Floors carries forward a proven legacy of quality flooring and wall solutions built over decades of hands-on project experience.
                        We help clients shape stylish, durable spaces through curated materials, practical guidance, and dependable execution support.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                            href="/collections"
                            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 dark:bg-accent text-white dark:text-black px-6 py-3 text-sm font-medium"
                        >
                            Explore Collections
                            <ArrowRight size={16} />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-white/15 px-6 py-3 text-sm font-medium hover:border-[#D4AF37] transition-colors"
                        >
                            Start Your Project
                        </Link>
                    </div>
                </Reveal>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {stats.map((item, index) => (
                        <Reveal key={item.label} delay={index * 0.04}>
                            <article className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] p-5 sm:p-6">
                                <p className="font-serif text-3xl sm:text-4xl text-[#D4AF37] leading-none">{item.value}</p>
                                <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.12em] text-foreground/65">{item.label}</p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                <Reveal className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] p-6 sm:p-8 md:p-10">
                    <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">Our Story</p>
                    <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-4">Always Best, Never Less</h2>
                    <p className="text-foreground/75 text-sm sm:text-base leading-relaxed mb-4">
                        What started as a focused surface solutions business in 2005 has grown into a trusted name for premium materials and project support.
                        Our approach blends design sensitivity with practical site-level understanding.
                    </p>
                    <p className="text-foreground/75 text-sm sm:text-base leading-relaxed">
                        From modern residences to large-format commercial environments, our team helps clients choose surfaces that look timeless, perform strongly,
                        and stay reliable over years of use.
                    </p>
                </Reveal>

                <Reveal delay={0.06} className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] p-6 sm:p-8 md:p-10">
                    <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">What We Offer</p>
                    <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-4">End-to-End Material Ecosystem</h2>
                    <ul className="space-y-2.5">
                        {offerings.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-foreground/80 text-sm sm:text-base">
                                <BadgeCheck size={18} className="mt-0.5 text-[#D4AF37] shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
                <Reveal className="mb-6 sm:mb-8">
                    <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">Why Clients Choose Us</p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight">Built on Trust, Delivered with Precision</h2>
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {differentiators.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <Reveal key={item.title} delay={index * 0.04}>
                                <article className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] p-5 sm:p-6">
                                    <div className="w-11 h-11 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] flex items-center justify-center text-[#D4AF37]">
                                        <Icon size={20} />
                                    </div>
                                    <h3 className="mt-4 text-xl font-medium">{item.title}</h3>
                                    <p className="mt-2 text-foreground/70 text-sm sm:text-base">{item.description}</p>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
                <Reveal className="rounded-3xl border border-black/10 dark:border-white/10 bg-[linear-gradient(120deg,rgba(212,175,55,0.11),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.82),rgba(255,255,255,0.82))] dark:bg-[linear-gradient(120deg,rgba(212,175,55,0.14),transparent_45%),linear-gradient(180deg,rgba(24,24,27,0.94),rgba(24,24,27,0.94))] text-foreground dark:text-white p-7 sm:p-10 md:p-14">
                    <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">Our Commitment</p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight max-w-4xl">
                        Every Surface Should Add Lasting Value To Your Space
                    </h2>
                    <p className="mt-4 text-foreground/75 dark:text-white/75 text-sm sm:text-base max-w-3xl">
                        We are committed to helping you create spaces that inspire, impress, and endure. From consultation to completion,
                        our focus stays on material quality, finish consistency, and project confidence.
                    </p>
                </Reveal>
            </section>
        </main>
    );
}
