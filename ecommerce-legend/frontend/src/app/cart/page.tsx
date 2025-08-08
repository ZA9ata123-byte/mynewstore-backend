"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Variant {
    id: number;
    price: string;
    attributes: { [key: string]: string };
    product: {
        name: string;
    };
}

interface CartItem {
    id: number;
    quantity: number;
    variant: Variant;
}

export default function CartPage() {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchCartItems = async () => {
        const token = localStorage.getItem('auth_token');
        if (!token) {
            setError('يجب عليك تسجيل الدخول لعرض السلة.');
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const res = await fetch('http://127.0.0.1:8000/api/cart', {
                headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' },
            });

            if (!res.ok) {
                throw new Error('فشل في جلب بيانات السلة من السيرفر');
            }

            const data = await res.json();
            setCartItems(data);
        } catch (err: any) {
            setError(err.message || 'حدث خطأ ما.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, []);

    const handleRemoveItem = async (variantId: number) => {
        const token = localStorage.getItem('auth_token');
        if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;

        try {
            const res = await fetch(`http://127.0.0.1:8000/api/cart/${variantId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` },
            });

            if (!res.ok) throw new Error('فشل في حذف المنتج');

            setCartItems(currentItems => currentItems.filter(item => item.variant.id !== variantId));
            alert('تم حذف المنتج بنجاح.');
        } catch (err) {
            alert('حدث خطأ أثناء الحذف.');
        }
    };

    const handleUpdateQuantity = async (variantId: number, newQuantity: number) => {
        if (newQuantity < 1) {
            handleRemoveItem(variantId);
            return;
        }

        const originalItems = [...cartItems];
        setCartItems(currentItems =>
            currentItems.map(item =>
                item.variant.id === variantId ? { ...item, quantity: newQuantity } : item
            )
        );

        const token = localStorage.getItem('auth_token');
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/cart/${variantId}`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify({ quantity: newQuantity }),
            });
            if (!res.ok) {
                 throw new Error(await res.json().then(d => d.message) || 'فشل تحديث الكمية');
            }
        } catch (err: any) {
            alert(`حدث خطأ: ${err.message}`);
            setCartItems(originalItems);
        }
    };

    const totalPrice = cartItems.reduce((total, item) => {
        return total + (parseFloat(item.variant.price) * item.quantity);
    }, 0);

    if (loading) return <p className="text-center mt-24">جاري تحميل السلة...</p>;

    return (
        <main className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">سلة المشتريات</h1>

            {error ? <p className="text-center text-red-500">{error}</p> : cartItems.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between border-b py-4">
                                <div className="flex items-center mb-4 sm:mb-0">
                                    <div className="w-24 h-24 bg-gray-200 rounded-md mr-4 rtl:ml-4 flex-shrink-0"></div>
                                    <div>
                                        <h2 className="text-lg font-semibold">{item.variant.product.name}</h2>
                                        <div className="text-sm text-gray-500">
                                            {Object.entries(item.variant.attributes).map(([key, value]) => (
                                                <span key={key} className="mr-2 rtl:ml-2">{key}: {value}</span>
                                            ))}
                                        </div>
                                        <button onClick={() => handleRemoveItem(item.variant.id)} className="text-red-500 hover:text-red-700 text-sm font-semibold mt-1">حذف</button>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-6 rtl:space-x-reverse">
                                    <div className="flex items-center border rounded-md">
                                        <button onClick={() => handleUpdateQuantity(item.variant.id, item.quantity - 1)} className="px-3 py-1 font-bold">-</button>
                                        <span className="px-4">{item.quantity}</span>
                                        <button onClick={() => handleUpdateQuantity(item.variant.id, item.quantity + 1)} className="px-3 py-1 font-bold">+</button>
                                    </div>
                                    <p className="text-lg font-bold w-24 text-right">{(parseFloat(item.variant.price) * item.quantity).toFixed(2)} د.م.</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md h-fit">
                        <h2 className="text-2xl font-bold mb-4">ملخص الطلب</h2>
                        <div className="flex justify-between mb-4">
                            <span className="text-gray-700">الإجمالي</span>
                            <span className="font-bold text-xl">{totalPrice.toFixed(2)} د.م.</span>
                        </div>
                        <Link href="/checkout" className="bg-green-500 text-white w-full py-3 rounded-lg font-bold hover:bg-green-600 text-center block">
                            الانتقال إلى الدفع
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="text-center bg-white p-12 rounded-lg shadow-md">
                    <p className="text-xl text-gray-500 mb-4">سلتك فارغة حالياً.</p>
                    <Link href="/" className="text-blue-500 hover:underline">
                        ابدأ التسوق
                    </Link>
                </div>
            )}
        </main>
    );
}