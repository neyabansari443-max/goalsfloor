"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import clsx from "clsx";
import { getImageUrl } from "@/utils/cloudinary";

const rawScenarios = [
    {
        id: "interior-wall-panel",
        title: "Interior Wall Panel",
        thumbnail: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477077/White_Color_Wpc_Louvers.png",
        gallery: [
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477077/White_Color_Wpc_Louvers.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477074/Black_Color_Wpc_Louvers.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477070/Imageclad_Wpc_Panel.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477068/Imageclad_Wpc_Fluted_Panel.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477064/Pencilclad_Wpc_Louvers.png",
        ],
    },
    {
        id: "charcoal",
        title: "Charcoal Moulding",
        thumbnail: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476669/charcoal_moulding_supplier_in_gurgaon.jpg",
        gallery: [
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476669/charcoal_moulding_supplier_in_gurgaon.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476665/best_charcoal_moulding_in_gurgaon.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476523/Charcoal_Moulding_Wholesaler_In_Gurgaon.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476505/pvc_charcoal_moulding_design.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476667/charcoal_moulding_design.jpg",
        ],
    },
    {
        id: "exterior-louver",
        title: "Exterior Louver",
        thumbnail: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478708/wpc_exterior_louver_installation_image.jpg",
        gallery: [
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478708/wpc_exterior_louver_installation_image.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478703/Best_Exterior_Fluted_Panel_In_India_2.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478698/best_exterior_louver_company_in_india.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478690/best_wpc_exterior_Louver_Supplier_In_India.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478704/wpc_Exterior_Louvers_2.png",
        ],
    },
    {
        id: "pu-stone",
        title: "Cobra PU Stone",
        thumbnail: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477244/Pu_Stone_Supplier_In_Gurgaon.jpg",
        gallery: [
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477244/Pu_Stone_Supplier_In_Gurgaon.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477249/Pu_FauxStone_Design.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477250/Pu_Stone_Installed_Design.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477248/White_Color_Pu_Stone.jpg",
        ],
    },
    {
        id: "timber-tubes",
        title: "WPC Timber Tubes",
        thumbnail: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478750/wpc_timber_tube_for_commercial_use.png",
        gallery: [
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478750/wpc_timber_tube_for_commercial_use.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478729/wpc_timber_tube_Supplier_In_Gurgaon_2.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478740/Installed_Timber_tube.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478748/wpc_timber_tube_Wholesaler_In_Delhi.png",
        ],
    },
    {
        id: "flooring",
        title: "Wooden Flooring",
        thumbnail: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478800/Screenshot_2025-11-11_211221.png",
        gallery: [
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478800/Screenshot_2025-11-11_211221.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478796/Screenshot_2025-11-11_211247.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478794/Screenshot_2025-11-11_211322.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478789/Screenshot_2025-11-11_211357.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478787/Screenshot_2025-11-11_211820.png",
        ],
    },
    {
        id: "hybrid-flooring",
        title: "Hybrid Flooring",
        thumbnail: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477090/Ocean_Waterproof_Laminate_FLooring.jpg",
        gallery: [
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477090/Ocean_Waterproof_Laminate_FLooring.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477239/waterproof_laminate_flooring_supplier_in_gurgaon.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477238/Waterproof_Laminate_FLooring.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477237/100_hour_waterproof_laminate_flooring.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477089/Waterproof_Laminate_FLooring_In_Gurgaon.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477089/Waterproof_Hybrid_Flooring.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478808/Screenshot_2025-11-11_211116.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478803/light_walnut_laminate_flooring_installed_image.png",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477231/hybrid_laminate_flooring.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772477243/hybrid_waterproof_laminate_flooring.jpg",
        ],
    },
    {
        id: "artificial-grass",
        title: "Artificial Grass",
        thumbnail: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476497/artificial_grass_wholesaler_in_delhi.jpg",
        gallery: [
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476497/artificial_grass_wholesaler_in_delhi.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476444/artificial_grass_supplier_in_india.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476431/artificial_grass_installed_picture.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772476418/premium_Artificial_grass_installed_photo.jpg",
        ],
    },
    {
        id: "wpc-decking",
        title: "WPC Decking",
        thumbnail: "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478661/commercial_use_wpc_decking.jpg",
        gallery: [
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478661/commercial_use_wpc_decking.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478659/premium_wpc_decking_supplier_in_gurgaon.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478655/Wpc_Decking_In_Gurgaon.jpg",
            "https://res.cloudinary.com/dcezlxt8r/image/upload/v1772478484/wpc_decking_installed_in_swimming_pool_area.jpg",
        ],
    },
];

const scenarios = rawScenarios.map((scenario) => ({
    ...scenario,
    thumbnail: getImageUrl(scenario.thumbnail, {
        width: 320,
        height: 320,
        crop: "fill",
        quality: "auto:eco",
    }),
    gallery: scenario.gallery.map((imagePath) =>
        getImageUrl(imagePath, {
            width: 1400,
            crop: "limit",
            quality: "auto:good",
        })
    ),
}));

export default function InspirationGallery() {
    const [activeScenario, setActiveScenario] = useState(scenarios[0]);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [slideDirection, setSlideDirection] = useState(1);
    const [isHovered, setIsHovered] = useState(false);
    const [isSlideLoading, setIsSlideLoading] = useState(true);
    const timerRef = useRef(null);

    // Auto-advance slides
    useEffect(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
        }

        if (!isHovered) {
            timerRef.current = setInterval(() => {
                setSlideDirection(1);
                setCurrentSlideIndex((prev) => (prev + 1) % activeScenario.gallery.length);
            }, 4000);
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [activeScenario.gallery.length, isHovered]);

    useEffect(() => {
        const currentSrc = activeScenario.gallery[currentSlideIndex];
        const nextSrc = activeScenario.gallery[(currentSlideIndex + 1) % activeScenario.gallery.length];
        [currentSrc, nextSrc].forEach((src) => {
            if (!src) return;
            const preloadedImage = new window.Image();
            preloadedImage.src = src;
        });
    }, [activeScenario, currentSlideIndex]);

    useEffect(() => {
        setIsSlideLoading(true);
    }, [activeScenario.id, currentSlideIndex]);

    const handleScenarioChange = (scenario) => {
        setSlideDirection(1);
        setActiveScenario(scenario);
        setCurrentSlideIndex(0);
    };

    const handlePrev = () => {
        setSlideDirection(-1);
        setCurrentSlideIndex((prev) => (prev === 0 ? activeScenario.gallery.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setSlideDirection(1);
        setCurrentSlideIndex((prev) => (prev + 1) % activeScenario.gallery.length);
    };

    const handleDotClick = (index) => {
        if (index === currentSlideIndex) return;
        setSlideDirection(index > currentSlideIndex ? 1 : -1);
        setCurrentSlideIndex(index);
    };

    // Drag constraints ref for mobile swipe
    const constraintsRef = useRef(null);

    return (
        <section className="py-24 px-4 md:px-8 max-w-[90rem] mx-auto overflow-hidden">
            <div className="text-center mb-12">
                <span className="block text-accent text-sm font-medium tracking-widest uppercase mb-4">
                    Endless Possibilities
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">
                    Inspiration Gallery
                </h2>
                <p className="text-foreground/60 max-w-2xl mx-auto">
                    Explore how our premium panels transform ordinary surfaces into extraordinary architectural features.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

                {/* Mobile Selection Strip (Visible on Mobile, Hidden on Desktop) */}
                <div className="lg:hidden w-full overflow-x-auto overflow-y-hidden relative snap-x snap-mandatory scrollbar-hide mb-4" ref={constraintsRef}>
                    <motion.div
                        drag="x"
                        dragConstraints={constraintsRef}
                        className="flex gap-4 cursor-grab active:cursor-grabbing w-max px-2"
                    >
                        {scenarios.map((scenario) => {
                            const isActive = activeScenario.id === scenario.id;
                            return (
                                <button
                                    key={scenario.id}
                                    onClick={() => handleScenarioChange(scenario)}
                                    className="flex flex-col items-center gap-2 shrink-0 focus:outline-none"
                                    style={{ width: "100px" }}
                                >
                                    <div
                                        className={clsx(
                                            "w-20 h-20 rounded-2xl overflow-hidden relative transition-all duration-300 pointer-events-none",
                                            isActive ? "scale-105 shadow-[0_0_20px_rgba(212,175,55,0.4)]" : "opacity-50 border border-white/10"
                                        )}
                                    >
                                        <Image
                                            src={scenario.thumbnail}
                                            alt={scenario.title}
                                            fill
                                            className="object-cover"
                                            sizes="80px"
                                            quality={65}
                                            loading="lazy"
                                        />
                                        {isActive && (
                                            <motion.div
                                                layoutId="galleryActiveBorderMobile"
                                                className="absolute inset-0 border-[3px] border-accent rounded-2xl z-10"
                                                initial={false}
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            />
                                        )}
                                    </div>
                                    <span
                                        className={clsx(
                                            "text-xs font-medium tracking-wide text-center transition-colors duration-300",
                                            isActive ? "text-accent" : "text-foreground/50"
                                        )}
                                    >
                                        {scenario.title}
                                    </span>
                                </button>
                            );
                        })}
                    </motion.div>
                </div>

                {/* Left Section: Main Slideshow Container (2/3 width on desktop) */}
                <div
                    className="w-full aspect-square md:aspect-video lg:aspect-[16/10] xl:aspect-[16/9] lg:max-w-[860px] relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 shadow-2xl group lg:col-span-8 lg:sticky lg:top-24"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`${activeScenario.id}-${currentSlideIndex}`}
                            custom={slideDirection}
                            initial={{ opacity: 0, scale: 1.03 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.01 }}
                            transition={{
                                opacity: { duration: 0.45, ease: "easeInOut" },
                                scale: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
                            }}
                            className="absolute inset-0"
                        >
                            <Image
                                src={activeScenario.gallery[currentSlideIndex]}
                                alt={`${activeScenario.title} Slide ${currentSlideIndex + 1}`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 75vw, 860px"
                                quality={74}
                                priority={activeScenario.id === scenarios[0].id && currentSlideIndex === 0}
                                onLoad={() => setIsSlideLoading(false)}
                            />
                            {/* Gradient for legibility at bottom if we ever add text */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                        </motion.div>
                    </AnimatePresence>

                    <AnimatePresence>
                        {isSlideLoading && (
                            <motion.div
                                key="slide-loader"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0 z-10 pointer-events-none bg-[#121212] overflow-hidden"
                            >
                                {/* Diagonal Youtube Style Shimmer */}
                                <motion.div
                                    className="absolute inset-0 w-[200%] h-full pointer-events-none"
                                    style={{
                                        background: "linear-gradient(100deg, transparent 40%, rgba(255, 255, 255, 0.15) 50%, transparent 60%)"
                                    }}
                                    initial={{ x: "-100%" }}
                                    animate={{ x: "100%" }}
                                    transition={{
                                        duration: 1.6,
                                        ease: "easeInOut",
                                        repeat: Infinity,
                                    }}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Hover / Manual Controls */}
                    <button
                        onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-black/60 transition-all opacity-100 md:opacity-0 group-hover:opacity-100 focus:outline-none"
                        aria-label="Previous Slide"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); handleNext(); }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-black/60 transition-all opacity-100 md:opacity-0 group-hover:opacity-100 focus:outline-none"
                        aria-label="Next Slide"
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Progress Dots */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                        {activeScenario.gallery.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={(e) => { e.stopPropagation(); handleDotClick(idx); }}
                                className={clsx(
                                    "w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none",
                                    idx === currentSlideIndex
                                        ? "bg-accent scale-125"
                                        : "bg-white/40 hover:bg-white/80"
                                )}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Right Section: Desktop Category Selector Grid (1/3 width on desktop) */}
                <div className="hidden lg:grid grid-cols-2 xl:grid-cols-3 gap-5 lg:col-span-4">
                    {scenarios.map((scenario) => {
                        const isActive = activeScenario.id === scenario.id;
                        return (
                            <button
                                key={scenario.id}
                                onClick={() => handleScenarioChange(scenario)}
                                className="group flex flex-col items-center gap-3 w-full max-w-[135px] text-center focus:outline-none"
                            >
                                <div
                                    className={clsx(
                                        "w-full aspect-[4/3] rounded-2xl overflow-hidden relative transition-all duration-300",
                                        isActive ? "shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-[1.02]" : "opacity-60 group-hover:opacity-90 border border-white/10"
                                    )}
                                >
                                    <Image
                                        src={scenario.thumbnail}
                                        alt={scenario.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(min-width: 1280px) 135px, 120px"
                                        quality={65}
                                        loading="lazy"
                                    />
                                    {isActive && (
                                        <motion.div
                                            layoutId="galleryActiveBorderDesktop"
                                            className="absolute inset-0 border-[3px] border-accent rounded-2xl z-10"
                                            initial={false}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                </div>
                                <span
                                    className={clsx(
                                        "text-sm font-medium tracking-wide transition-colors duration-300",
                                        isActive ? "text-accent" : "text-foreground/60 group-hover:text-foreground/90"
                                    )}
                                >
                                    {scenario.title}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
