import Link from "next/link";
import { getPosts } from "../../lib/blogData";
import Reveal from "../../components/Reveal";

function formatDate(dateString) {
    if (!dateString) return "";

    return new Date(dateString).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

export const metadata = {
    title: "Journal & Insights | Goals Floors",
    description: "Interior design ideas, material guides, and premium space inspiration by Goals Floors in Gurugram, Delhi NCR.",
};

export default async function BlogPage() {
    const posts = await getPosts();

    return (
        <main className="min-h-screen bg-background text-foreground pt-24 sm:pt-28 md:pt-32 pb-14 sm:pb-20">
            <section className="max-w-7xl mx-auto px-4 sm:px-6">
                <Reveal className="mb-10 sm:mb-14">
                    <p className="text-[#D4AF37] uppercase tracking-[0.22em] text-xs sm:text-sm mb-3">Journal</p>
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-tight">Design Stories & Insights</h1>
                    <p className="text-foreground/70 mt-4 max-w-2xl text-sm sm:text-base">
                        Explore modern interior trends, flooring guidance, and practical execution tips from the Goals Floors editorial desk.
                    </p>
                </Reveal>

                {posts.length === 0 ? (
                    <Reveal className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/75 dark:bg-zinc-900/70 p-8 sm:p-10 text-center">
                        <p className="text-lg text-foreground">No blog posts available right now.</p>
                        <p className="text-foreground/65 mt-2">Please check again soon.</p>
                    </Reveal>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
                        {posts.map((post, index) => (
                            <Reveal key={post.id} delay={index * 0.03}>
                                <Link
                                    href={`/blog/${post.slug}`}
                                    className="group block rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white/80 dark:bg-zinc-900/70 hover:border-[#D4AF37]/70 hover:shadow-[0_0_0_1px_rgba(212,175,55,0.45)] transition-all duration-300"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                                    </div>

                                    <div className="p-5 sm:p-6">
                                        <p className="text-[#D4AF37] text-xs sm:text-sm tracking-wide mb-2">{formatDate(post.date)}</p>
                                        <p className="text-foreground/60 dark:text-white/60 text-xs uppercase tracking-[0.14em] mb-3">{post.category}</p>
                                        <h2 className="font-serif text-2xl leading-snug mb-3 line-clamp-2 text-foreground">{post.title}</h2>
                                        <p className="text-foreground/70 dark:text-white/70 text-sm sm:text-base line-clamp-4">{post.excerpt}</p>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
