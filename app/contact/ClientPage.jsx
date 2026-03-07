"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Mail, MapPin, Phone, Send } from "lucide-react";
import { CONTACT_INFO } from "../../lib/contactInfo";

const initialFormData = {
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
};

const interestOptions = [
    "Flooring",
    "Wall Panels",
    "Decking",
    "Artificial Grass",
    "Turnkey Services",
    "Other",
];

const googleMapsUrl =
    "https://www.google.com/maps/search/Goals+Floors/@28.479694,77.095177,13z?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDMwMi4wIKXMDSoASAFQAw%3D%3D";

function validatePhone(value) {
    const digits = value.replace(/\D/g, "");

    // If number starts with India code 91, require exactly 12 digits.
    if (digits.startsWith("91")) {
        return digits.length === 12;
    }

    // Otherwise require exactly 10 digits.
    return digits.length === 10;
}

function normalizePhoneInput(value) {
    const hasLeadingPlus = value.trim().startsWith("+");
    const digits = value.replace(/\D/g, "");
    const maxDigits = digits.startsWith("91") ? 12 : 10;
    const limitedDigits = digits.slice(0, maxDigits);

    if (hasLeadingPlus && limitedDigits.startsWith("91")) {
        return `+${limitedDigits}`;
    }

    return limitedDigits;
}



export default function ContactPage() {
    const [formData, setFormData] = useState(initialFormData);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const confettiPieces = useMemo(
        () =>
            Array.from({ length: 24 }, (_, index) => ({
                id: index,
                left: `${(index * 37) % 100}%`,
                delay: Math.min((index % 8) * 0.08, 0.12),
                duration: Math.min(0.5 + (index % 5) * 0.15, 0.5),
            })),
        []
    );

    function handleInputChange(event) {
        const { name, value } = event.target;

        if (name === "phone") {
            const normalizedPhone = normalizePhoneInput(value);
            setFormData((prev) => ({ ...prev, phone: normalizedPhone }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }

        if (error) setError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!validatePhone(formData.phone)) {
            setError("Phone must be exactly 10 digits, or 12 digits when starting with 91 (+91 allowed).");
            return;
        }

        setIsLoading(true);
        setError("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok || !result?.success) {
                const message =
                    typeof result?.error === "string"
                        ? result.error
                        : "Unable to send your message right now. Please try again.";
                throw new Error(message);
            }

            setIsSuccess(true);
            setFormData(initialFormData);
        } catch (submitError) {
            setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 bg-background">
            <section className="max-w-7xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden rounded-3xl border border-black/10 dark:border-white/10 grid grid-cols-1 lg:grid-cols-2"
                >
                    <div className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between relative">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.16),transparent_40%)] pointer-events-none" />

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="relative z-10"
                        >
                            <p className="text-accent uppercase tracking-[0.2em] text-xs sm:text-sm mb-4">Contact Goals Floors</p>
                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight mb-4">Get in Touch</h1>
                            <p className="text-zinc-700 dark:text-white/75 text-sm sm:text-base max-w-md">
                                Share your project goals and our team will help you with material recommendations, timeline, and execution planning.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="relative z-10 mt-10 space-y-5"
                        >
                            <div className="flex items-start gap-3">
                                <span className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/15 flex items-center justify-center text-accent">
                                    <Phone size={18} />
                                </span>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-zinc-600 dark:text-white/50">Phone</p>
                                    <a href={`tel:${CONTACT_INFO.phoneHref}`} className="text-zinc-900 dark:text-white/90 hover:text-accent transition-colors">
                                        {CONTACT_INFO.phoneDisplay}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/15 flex items-center justify-center text-accent">
                                    <Mail size={18} />
                                </span>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-zinc-600 dark:text-white/50">Email</p>
                                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-zinc-900 dark:text-white/90 hover:text-accent transition-colors">
                                        {CONTACT_INFO.email}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/15 flex items-center justify-center text-accent">
                                    <MapPin size={18} />
                                </span>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-zinc-600 dark:text-white/50">Address</p>
                                    <p className="text-zinc-900 dark:text-white/90">{CONTACT_INFO.address}</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                            className="relative z-10 mt-10 rounded-2xl border border-accent/35 bg-black/[0.03] dark:bg-black/25 p-3 sm:p-4"
                        >
                            <a
                                href={googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block h-44 sm:h-52 rounded-xl overflow-hidden border border-black/10 dark:border-white/10 relative group"
                                aria-label="Open Goals Floors location on Google Maps"
                            >
                                <iframe
                                    title="Goals Floors map preview"
                                    src="https://maps.google.com/maps?q=28.479694,77.095177&z=13&output=embed"
                                    className="w-full h-full"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
                                <div className="absolute left-3 bottom-3">
                                    <p className="text-accent tracking-[0.18em] uppercase text-[10px] sm:text-xs">Map Preview</p>
                                    <p className="text-white text-xs sm:text-sm">Goals Floors • Gurugram</p>
                                </div>
                            </a>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.6, delay: 0.12 }}
                        className="bg-zinc-50 dark:bg-zinc-950 p-7 sm:p-10 lg:p-12"
                    >
                        {!isSuccess ? (
                            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium mb-1.5 text-foreground/80">Name</label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.03] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 px-4 py-3 outline-none focus:border-accent"
                                        placeholder="Your full name"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium mb-1.5 text-foreground/80">Email</label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.03] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 px-4 py-3 outline-none focus:border-accent"
                                            placeholder="you@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium mb-1.5 text-foreground/80">Phone</label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            required
                                            inputMode="numeric"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            maxLength={13}
                                            className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.03] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 px-4 py-3 outline-none focus:border-accent"
                                            placeholder="+91XXXXXXXXXX"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="interest" className="block text-sm font-medium mb-1.5 text-foreground/80">Interest</label>
                                    <div className="relative">
                                        <select
                                            id="interest"
                                            name="interest"
                                            required
                                            value={formData.interest}
                                            onChange={handleInputChange}
                                            className="w-full appearance-none rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 px-4 pr-11 py-3 outline-none shadow-[0_0_0_1px_rgba(212,175,55,0.08)] focus:border-accent focus:shadow-[0_0_0_3px_rgba(212,175,55,0.2)]"
                                        >
                                            <option value="" disabled style={{ color: "#6b7280", backgroundColor: "#ffffff" }}>
                                                Select your requirement
                                            </option>
                                            {interestOptions.map((option) => (
                                                <option
                                                    key={option}
                                                    value={option}
                                                    style={{ color: "#111827", backgroundColor: "#ffffff" }}
                                                >
                                                    {option}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown
                                            size={18}
                                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-accent"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium mb-1.5 text-foreground/80">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.03] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 px-4 py-3 outline-none focus:border-accent resize-none"
                                        placeholder="Tell us about your project..."
                                    />
                                </div>

                                {error && (
                                    <p className="text-sm rounded-lg bg-red-500/10 border border-red-500/25 text-red-500 px-3 py-2">
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 dark:bg-accent text-white dark:text-black px-6 py-3 font-medium hover:opacity-90 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <>
                                            <span className="w-4 h-4 rounded-full border-2 border-white/40 dark:border-black/40 border-t-white dark:border-t-black animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={16} />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        ) : (
                            <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-8 sm:p-10 min-h-[420px] flex flex-col justify-center items-start">
                                {confettiPieces.map((piece) => (
                                    <motion.span
                                        key={piece.id}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: [0, 1, 0], y: [0, 260], rotate: [0, 160] }}
                                        transition={{
                                            duration: piece.duration,
                                            delay: piece.delay,
                                            repeat: Infinity,
                                            repeatDelay: 0.15,
                                            ease: "easeOut",
                                        }}
                                        className="absolute top-2 w-2 h-2 rounded-full bg-accent"
                                        style={{ left: piece.left }}
                                    />
                                ))}

                                <div className="relative z-10">
                                    <p className="text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm uppercase tracking-[0.18em] mb-3">
                                        Message Sent
                                    </p>
                                    <h2 className="font-serif text-3xl sm:text-4xl mb-3 text-foreground">
                                        Thank you for reaching out.
                                    </h2>
                                    <p className="text-foreground/70 max-w-md">
                                        Our team has received your enquiry and will contact you shortly with the next steps.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setIsSuccess(false);
                                            setError("");
                                        }}
                                        className="mt-7 px-5 py-2.5 rounded-full border border-black/15 dark:border-white/15 hover:border-accent transition-colors text-sm"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            </section>
        </main>
    );
}
