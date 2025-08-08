"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';

// --- Interfaces ---
interface Variant {
    id: number;
    price: string;
    stock_quantity: number;
    attributes: { [key: string]: string };
    image_url: string | null;
}

interface Product {
    id: number;
    name: string;
    description: string;
    image_url: string | null;
    variants: Variant[];
}

export default function ProductPage() {
    const params = useParams();
    const id = params.id as string;
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        // 1. إنشاء وحدة تحكم للإلغاء
        const controller = new AbortController();

        const fetchProduct = async () => {
            try {
                // 2. تمرير الإشارة (signal) لطلب fetch
                const res = await fetch(`http://127.0.0.1:8000/api/products/${id}`, {
                    cache: 'no-store',
                    signal: controller.signal //  <-- السطر المهم
                });

                if (!res.ok) {
                    throw new Error('Failed to fetch product');
                }
                
                const data = await res.json();
                setProduct(data);

            } catch (error: any) {
                // تجاهل أخطاء الإلغاء لأنها طبيعية ومتوقعة
                if (error.name !== 'AbortError') {
                    console.error("Fetch Error:", error);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

        // 3. دالة التنظيف: هادي كتخدم ملي الكومبوننت كيتحيد
        return () => {
            controller.abort(); //  <-- إلغاء الطلب إذا كان مازال خدام
        };
    }, [id]);
    
    // عرض رسالة التحميل
    if (loading) {
        return <p className="text-center text-xl mt-24">جاري تحميل المنتج...</p>;
    }
    
    // عرض رسالة في حالة عدم العثور على المنتج
    if (!product) {
        return <p className="text-center text-xl mt-24">لم يتم العثور على المنتج.</p>;
    }

    // عرض تفاصيل المنتج بعد التحميل بنجاح
    return (
        <main className="container mx-auto p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <div className="bg-gray-200 w-full h-96 rounded-lg flex items-center justify-center relative overflow-hidden">
                        {product.image_url ? (
                            <Image 
                                src={product.image_url} 
                                alt={product.name} 
                                fill 
                                style={{objectFit: 'cover'}} 
                                priority // لتحميل الصورة الرئيسية بشكل أسرع
                            />
                        ) : (
                            <span className="text-gray-500">لا توجد صورة</span>
                        )}
                    </div>
                </div>
                <div>
                    <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
                    <p className="text-gray-600 mb-6">{product.description}</p>
                    
                    {/* سنضيف هنا منطق المتغيرات وزر الإضافة للسلة لاحقاً */}
                    <div className="bg-gray-100 p-4 rounded-lg mt-6">
                        {product.variants && product.variants.length > 0 ? (
                            <p className="text-3xl font-bold text-green-600 mb-4">
                                {product.variants[0].price} د.م.
                            </p>
                        ) : (
                            <p className="text-xl text-red-500 mb-4">السعر غير متوفر</p>
                        )}
                        <button className="bg-blue-500 text-white font-bold py-3 px-6 rounded w-full hover:bg-blue-600 transition-colors">
                            أضف للسلة (قريباً)
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}