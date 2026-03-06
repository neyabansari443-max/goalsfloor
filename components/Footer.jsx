"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram } from "lucide-react";
import { CONTACT_INFO } from "../lib/contactInfo";

export default function Footer() {
    const pathname = usePathname();

    if (pathname === "/visualizer") return null;

    return (
        <footer className="bg-zinc-100/80 dark:bg-background border-t border-black/10 dark:border-white/10 text-foreground py-12 sm:py-14 md:py-20 mt-16 sm:mt-20 md:mt-24 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 md:gap-8 lg:gap-16">

                {/* Left: Branding */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <Link href="/" className="text-3xl font-serif font-bold tracking-wider mb-4">
                        GOALS<span className="text-accent">FLOORS</span>
                    </Link>
                    <p className="text-foreground/65 tracking-wide text-sm">
                        Elevating Walls since 2024.
                    </p>
                </div>

                {/* Middle: Links */}
                <div className="flex flex-col items-center">
                    <h4 className="text-lg font-serif mb-6">Explore</h4>
                    <ul className="space-y-4 flex flex-col items-center">
                        <li>
                            <Link href="/" className="text-foreground/75 hover:text-accent transition-colors text-sm uppercase tracking-widest">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/collections" className="text-foreground/75 hover:text-accent transition-colors text-sm uppercase tracking-widest">
                                Collections
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" className="text-foreground/75 hover:text-accent transition-colors text-sm uppercase tracking-widest">
                                About Us
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Right: Contact */}
                <div className="flex flex-col items-center md:items-end text-center md:text-right">
                    <h4 className="text-lg font-serif mb-6">Contact Us</h4>
                    <div className="space-y-2 text-foreground/75 text-sm w-full md:max-w-[300px]">
                        <p>
                            <a href={`tel:${CONTACT_INFO.phoneHref}`} className="hover:text-accent transition-colors">{CONTACT_INFO.phoneDisplay}</a>
                        </p>
                        <p>
                            <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-accent transition-colors">{CONTACT_INFO.email}</a>
                        </p>
                        <p className="pt-3 break-words">
                            {CONTACT_INFO.address}
                        </p>
                        <p className="pt-2 flex items-center justify-center md:justify-end">
                            <a
                                href={CONTACT_INFO.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 hover:text-accent transition-colors"
                            >
                                <Instagram size={15} />
                                <span>Instagram: @goalsfloors</span>
                            </a>
                        </p>
                    </div>
                </div>

            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-black/10 dark:border-white/10 flex flex-col md:flex-row items-center justify-between text-foreground/40 text-xs tracking-wider text-center md:text-left">
                <p>&copy; {new Date().getFullYear()} Goals Floors. All rights reserved.</p>
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-4 md:mt-0">
                    <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
