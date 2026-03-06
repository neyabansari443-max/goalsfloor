export function generateMetadata({ params }) {
    return {
        title: `Product ${params.id} | Goals Floors`,
        description: "Explore premium products at Goals Floors in Gurugram, Delhi NCR.",
    };
}

export default function ProductDetailPage({ params }) {
    return (
        <div className="min-h-screen flex items-center justify-center pt-20">
            <h1 className="text-4xl font-serif">Product {params.id}</h1>
        </div>
    );
}
