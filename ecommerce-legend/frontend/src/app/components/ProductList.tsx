"use client";

import Link from 'next/link';
import Image from 'next/image';

// تعريف أنواع البيانات
interface Variant {
    id: number;
    price: string;
    attributes: { [key: string]: string };
}
interface Product {
    id: number;
    name: string;
    description: string;
    image_url: string | null;
    variants: Variant[];
}

export default function ProductList({ products }: { products: Product[] }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
            {products.map((product) => {
                const isSimpleProduct = product.variants.length === 1 && Object.keys(product.variants[0].attributes).length === 0;
                const variant = product.variants[0];

                return (
                    <div key={product.id} className="border rounded-lg shadow-lg flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105">
                        <Link href={`/products/${product.id}`} className="flex-grow">
                            <div className="relative w-full h-48 bg-gray-200">
                                {product.image_url ? (
                                    <Image src={product.image_url} alt={product.name} fill style={{objectFit: 'cover'}} />
                                ) : (
                                    <div className="flex items-center justify-center h-full"><span className="text-gray-500">لا توجد صورة</span></div>
                                )}
                            </div>
                            <div className="p-4">
                                <h2 className="text-xl font-bold mb-2 truncate">{product.name}</h2>
                                <p className="text-gray-600 text-sm mb-4 h-10 overflow-hidden">{product.description}</p>
                            </div>
                        </Link>
                        <div className="p-4 border-t flex justify-between items-center bg-gray-50">
                            <p className="text-lg font-semibold text-green-600">
                                {isSimpleProduct ? `${variant.price} د.م.` : `يبدأ من: ${variant.price} د.م.`}
                            </p>
                            <Link href={`/products/${product.id}`} className="bg-gray-500 text-white font-bold py-2 px-3 rounded hover:bg-gray-700 transition-colors text-center block text-sm">
                                عرض التفاصيل
                            </Link>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}