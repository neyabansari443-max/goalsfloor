export default function Loading() {
    return (
        <main className="min-h-screen bg-black text-white pt-24 sm:pt-28 md:pt-32 pb-14 sm:pb-20">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-center min-h-[60vh]">
                <div className="rounded-2xl border border-white/15 bg-zinc-900/75 px-6 py-5 flex items-center gap-3">
                    <span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-[#D4AF37] animate-spin" />
                    <p className="text-sm sm:text-base tracking-wide text-white/90">Please wait, loading...</p>
                </div>
            </section>
        </main>
    );
}
