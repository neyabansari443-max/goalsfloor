import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "../../../lib/blogData";
import Reveal from "../../../components/Reveal";

function formatDate(dateString) {
    if (!dateString) return "";

    return new Date(dateString).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
}

export async function generateStaticParams() {
    const posts = await getPosts();
    return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
    const post = await getPost(params.slug);

    if (!post) {
        return {
            title: "Blog Post Not Found | Goals Floors",
        };
    }

    return {
        title: `${post.title} | Goals Floors Journal`,
        description: post.excerpt
            ? `${post.excerpt} | Goals Floors in Gurugram, Delhi NCR.`
            : "Read this article on Goals Floors Journal in Gurugram, Delhi NCR.",
    };
}

export default async function BlogPostPage({ params }) {
    const post = await getPost(params.slug);

    if (!post) notFound();

    return (
        <main className="min-h-screen bg-background text-foreground pt-20 sm:pt-24 md:pt-28 pb-14 sm:pb-20">
            <article className="max-w-4xl mx-auto px-4 sm:px-6">
                <Reveal className="inline-block mb-6">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#e5c767] transition-colors"
                    >
                        ← Back to Blogs
                    </Link>
                </Reveal>

                <Reveal className="rounded-3xl border border-black/10 dark:border-white/10 mb-8 sm:mb-10 bg-white/80 dark:bg-zinc-900/70 p-5 sm:p-8 md:p-10">
                    <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 mb-6 sm:mb-8 bg-zinc-200 dark:bg-zinc-800">
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-auto md:h-[320px] lg:h-[360px] object-cover"
                        />
                    </div>
                    <p className="text-[#D4AF37] text-xs sm:text-sm tracking-[0.16em] uppercase mb-2">
                        {formatDate(post.date)}
                    </p>
                    <p className="text-foreground/60 dark:text-white/60 text-xs uppercase tracking-[0.14em] mb-3">{post.category}</p>
                    <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight text-foreground dark:text-white">
                        {post.title}
                    </h1>
                </Reveal>

                <Reveal delay={0.06} className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/75 dark:bg-zinc-900/60 p-5 sm:p-8 md:p-10">
                    <div
                        className="prose prose-zinc dark:prose-invert md:prose-lg prose-headings:font-serif prose-headings:text-zinc-900 dark:prose-headings:text-white prose-p:text-zinc-700 dark:prose-p:text-white/80 prose-strong:text-zinc-900 dark:prose-strong:text-white prose-a:text-[#D4AF37] hover:prose-a:text-[#e5c767] prose-li:text-zinc-700 dark:prose-li:text-white/80 max-w-none prose-img:rounded-xl"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                </Reveal>
            </article>
        </main>
    );
}
