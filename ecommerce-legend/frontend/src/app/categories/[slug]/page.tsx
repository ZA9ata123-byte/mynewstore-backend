import ProductList from "@/app/components/ProductList";

async function getProductsByCategory(slug: string) {
    try {
        const res = await fetch(`http://127.0.0.1:8000/api/categories/${slug}/products`, { cache: 'no-store' });
        if (!res.ok) return [];
        return res.json();
    } catch (error) {
        return [];
    }
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
    const products = await getProductsByCategory(params.slug);

    return (
        <main className="container mx-auto p-8">
            <h1 className="text-4xl font-bold text-center mb-8 capitalize">
                منتجات قسم: {decodeURIComponent(params.slug).replace(/-/g, ' ')}
            </h1>
            
            {products.length > 0 ? (
                <ProductList products={products} />
            ) : (
                <p className="text-center text-gray-500 text-xl mt-12">
                    لا توجد منتجات في هذا القسم حالياً.
                </p>
            )}
        </main>
    );
}