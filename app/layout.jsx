import { Inter, Playfair_Display } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ThemeProvider from "../components/ThemeProvider";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import GlobalRouteLoader from "../components/GlobalRouteLoader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata = {
    metadataBase: new URL("https://goalsfloors.in"),
    title: {
        default: "Goals Floors | Charcoal Louvers, WPC Panels, Wooden Flooring",
        template: "%s | Goals Floors",
    },
    description:
        "Goals Floors delivers premium Charcoal Louvers, WPC Panels, Wooden Flooring, and Interior Design solutions for homes and commercial spaces in Gurugram and Delhi NCR.",
    keywords: [
        "Goals Floors",
        "Charcoal Louvers",
        "WPC Panels",
        "Wooden Flooring",
        "Interior Design",
        "Gurugram",
        "Delhi NCR",
    ],
    openGraph: {
        title: "Goals Floors | Premium Interior Surfaces in Gurugram, Delhi NCR",
        description:
            "Transform your space with premium Charcoal Louvers, WPC Panels, Wooden Flooring, and Interior Design expertise in Gurugram and Delhi NCR.",
        url: "https://goalsfloors.in",
        siteName: "Goals Floors",
        locale: "en_IN",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Goals Floors | Premium Interior Surfaces",
        description:
            "Premium Charcoal Louvers, WPC Panels, Wooden Flooring, and Interior Design services in Gurugram and Delhi NCR.",
    },
    alternates: {
        canonical: "/",
    },
    icons: {
        icon: "/images/team/goals_floors_logo_svg_white_background.svg",
        shortcut: "/images/team/goals_floors_logo_svg_white_background.svg",
        apple: "/images/team/goals_floors_logo_svg_white_background.svg",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
            <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "LocalBusiness",
                            name: "Goals Floors",
                            image: "https://goalsfloors.in/images/logo.png",
                            "@id": "https://goalsfloors.in",
                            url: "https://goalsfloors.in",
                            telephone: "+91-9876543210",
                            description:
                                "Goals Floors provides premium Charcoal Louvers, WPC Panels, Wooden Flooring, and Interior Design services in Gurugram and Delhi NCR.",
                            areaServed: ["Gurugram", "Delhi NCR"],
                            address: {
                                "@type": "PostalAddress",
                                addressLocality: "Gurugram",
                                addressRegion: "Delhi NCR",
                                addressCountry: "IN",
                            },
                            keywords: ["Charcoal Louvers", "WPC Panels", "Wooden Flooring", "Interior Design"],
                        }),
                    }}
                />
                <ThemeProvider>
                    <Suspense fallback={null}>
                        <GlobalRouteLoader />
                    </Suspense>
                    <Navbar />
                    {children}
                    <Footer />
                    <FloatingWhatsApp />
                </ThemeProvider>
            </body>
        </html>
    );
}
