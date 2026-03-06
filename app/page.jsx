import Hero from "@/components/Hero";
import AboutLayered from "@/components/AboutLayered";
import InspirationGallery from "@/components/InspirationGallery";
import MaterialShowcase from "@/components/MaterialShowcase";
import MasonryGrid from "@/components/MasonryGrid";
import Features from "@/components/Features";

export const metadata = {
    title: "Goals Floors - Premium Interior Design, Panels & Flooring in Gurugram",
    description: "Transform your spaces with Goals Floors in Gurugram, Delhi NCR. We offer premium Charcoal Louvers, WPC Panels, and Wooden Flooring solutions for elegant interior design.",
};

export default function Home() {
    return (
        <main className="min-h-screen bg-background font-sans overflow-x-hidden">
            <Hero />
            <AboutLayered />
            <InspirationGallery />
            <MaterialShowcase />
            <MasonryGrid />
            <Features />
        </main>
    );
}
