"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";

const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Collections", href: "/collections" },
    { name: "Blog", href: "/blog" },
    { name: "Our Projects", href: "/projects" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    const isDark = theme === "dark";
    const pathname = usePathname();

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-black/15 dark:border-white/10"
        >
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-serif font-bold tracking-wider text-foreground">
                    GOALS<span className="text-accent">FLOORS</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-8">
                    {links.map((link, index) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="relative text-sm uppercase tracking-widest flex items-center gap-1.5 text-foreground/90 hover:text-foreground transition-colors py-2"
                        >
                            {link.icon && <link.icon size={14} className="mb-0.5" />}
                            <span>{link.name}</span>
                            {hoveredIndex === index && (
                                <motion.div
                                    layoutId="navDot"
                                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-accent rounded-full"
                                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                />
                            )}
                        </Link>
                    ))}
                </div>

                {/* Icons */}
                <div className="flex items-center space-x-6 text-foreground/80">
                    <button
                        aria-label="Toggle theme"
                        onClick={() => mounted && setTheme(isDark ? "light" : "dark")}
                        className="hover:text-accent transition-colors"
                    >
                        {mounted && isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button
                        aria-label="Toggle mobile menu"
                        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                        className="md:hidden hover:text-accent transition-colors"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden border-t border-black/10 dark:border-white/10 bg-background/95 backdrop-blur-md"
                    >
                        <div className="px-6 py-4 flex flex-col gap-1">
                            {links.map((link) => {
                                const isActive = pathname === link.href;

                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className={`px-3 py-2.5 rounded-lg text-sm uppercase tracking-wider flex items-center gap-2 transition-colors ${isActive
                                            ? "text-foreground bg-black/5 dark:bg-white/10"
                                            : "text-foreground/80 hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10"
                                            }`}
                                    >
                                        {link.icon && <link.icon size={14} className="mb-0.5" />}
                                        <span>{link.name}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
