"use client";

import { usePathname } from "next/navigation";
import { WHATSAPP_URL } from "../lib/contactInfo";

export default function FloatingWhatsApp() {
    const pathname = usePathname();
    if (pathname === "/visualizer") return null;

    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C4A] text-white border border-white/30 shadow-[0_16px_34px_rgba(18,140,74,0.48)] ring-1 ring-black/10 flex items-center justify-center hover:scale-105 hover:shadow-[0_20px_36px_rgba(18,140,74,0.55)] transition-all duration-300"
        >
            <span className="absolute inset-0 rounded-full bg-white/10" aria-hidden="true" />
            <svg viewBox="0 0 16 16" className="relative z-10 w-7 h-7" aria-hidden="true" focusable="false">
                <path
                    fill="currentColor"
                    d="M13.601 2.326A7.854 7.854 0 0 0 8.003 0a7.856 7.856 0 0 0-6.8 11.781L0 16l4.346-1.138a7.86 7.86 0 0 0 3.657.903h.003a7.854 7.854 0 0 0 5.595-13.44zM8.006 14.41h-.002a6.5 6.5 0 0 1-3.316-.908l-.238-.141-2.58.676.688-2.513-.154-.257a6.494 6.494 0 0 1 .997-8.167 6.502 6.502 0 0 1 9.265 0 6.5 6.5 0 0 1-4.66 11.31zm3.565-4.887c-.195-.098-1.157-.571-1.337-.636-.178-.065-.308-.098-.438.098-.13.195-.504.636-.617.767-.114.13-.227.146-.422.049-.195-.098-.823-.303-1.568-.966-.58-.517-.972-1.156-1.087-1.352-.113-.195-.012-.3.085-.397.087-.086.195-.227.292-.341.098-.114.13-.195.195-.325.065-.13.032-.244-.016-.341-.049-.098-.438-1.056-.6-1.448-.16-.386-.323-.333-.438-.339-.114-.006-.243-.007-.373-.007-.13 0-.34.049-.519.244-.178.195-.68.664-.68 1.62 0 .957.696 1.883.793 2.013.098.13 1.37 2.09 3.32 2.93.465.2.828.318 1.11.406.467.15.892.128 1.228.078.375-.057 1.157-.472 1.32-.928.162-.455.162-.846.113-.928-.049-.081-.178-.13-.373-.227z"
                />
            </svg>
        </a>
    );
}
