"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const SAFETY_TIMEOUT_MS = 15000;

function isModifiedClick(event) {
    return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

export default function GlobalRouteLoader() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [visible, setVisible] = useState(false);
    const pendingNavigationRef = useRef(false);
    const safetyTimeoutRef = useRef(null);

    useEffect(() => {
        const handleDocumentClick = (event) => {
            if (event.defaultPrevented || isModifiedClick(event)) return;

            const anchor = event.target.closest("a[href]");
            if (!anchor) return;
            if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

            const href = anchor.getAttribute("href");
            if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) return;

            const nextUrl = new URL(anchor.href, window.location.href);
            const currentUrl = new URL(window.location.href);

            if (nextUrl.origin !== currentUrl.origin) return;
            if (
                nextUrl.pathname === currentUrl.pathname &&
                nextUrl.search === currentUrl.search
            ) {
                return;
            }

            pendingNavigationRef.current = true;
            setVisible(true);

            if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
            safetyTimeoutRef.current = setTimeout(() => {
                pendingNavigationRef.current = false;
                setVisible(false);
            }, SAFETY_TIMEOUT_MS);
        };

        document.addEventListener("click", handleDocumentClick, true);

        return () => {
            document.removeEventListener("click", handleDocumentClick, true);
            if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
        };
    }, []);

    useEffect(() => {
        if (!pendingNavigationRef.current) return;

        // Hide only after the app confirms navigation via pathname/search update.
        pendingNavigationRef.current = false;
        setVisible(false);
        if (safetyTimeoutRef.current) {
            clearTimeout(safetyTimeoutRef.current);
            safetyTimeoutRef.current = null;
        }

        return () => {
            if (safetyTimeoutRef.current) {
                clearTimeout(safetyTimeoutRef.current);
                safetyTimeoutRef.current = null;
            }
        };
    }, [pathname, searchParams]);

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-[9999] pointer-events-none bg-black/25 backdrop-blur-[2px]">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-2xl border border-white/20 bg-black/70 px-5 py-4 flex items-center gap-3 text-white shadow-2xl">
                    <span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-[#D4AF37] animate-spin" />
                    <span className="text-sm tracking-wide">Loading page...</span>
                </div>
            </div>
        </div>
    );
}
