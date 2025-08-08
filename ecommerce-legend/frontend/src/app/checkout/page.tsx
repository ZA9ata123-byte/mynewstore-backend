"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
    const [customerName, setCustomerName] = useState('');
    const [shippingAddress, setShippingAddress] = useState('');
    const [city, setCity] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const token = localStorage.getItem('auth_token');

        if (!token) {
            setError("يجب تسجيل الدخول لإتمام الطلب.");
            setLoading(false);
            return;
        }

        const shippingInfo = {
            customer_name: customerName,
            shipping_address: shippingAddress,
            city: city,
            phone: phone,
        };

        try {
            const res = await fetch('http://127.0.0.1:8000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(shippingInfo),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'فشل في إرسال الطلب.');
            }

            // إذا نجح الطلب، يتم توجيه المستخدم لصفحة النجاح
            router.push('/order-success');

        } catch (err: any) {
            setError(err.message || 'حدث خطأ في الاتصال بالسيرفر.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container mx-auto p-8">
            <h1 className="text-4xl font-bold text-center mb-8">إتمام الطلب</h1>
            <div className="max-w-2xl mx-auto">
                <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                    <h2 className="text-2xl font-semibold mb-6">1. معلومات الشحن</h2>

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="customer_name">الاسم الكامل</label>
                        <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                            id="customer_name" type="text" placeholder="مثال: علي محمد"
                            value={customerName} onChange={(e) => setCustomerName(e.target.value)} required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="shipping_address">العنوان بالتفصيل</label>
                        <textarea
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                            id="shipping_address" placeholder="مثال: شارع الحرية، عمارة 5، الطابق 3"
                            value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="city">المدينة</label>
                        <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                            id="city" type="text" placeholder="مثال: الدار البيضاء"
                            value={city} onChange={(e) => setCity(e.target.value)} required
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="phone">رقم الهاتف</label>
                        <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                            id="phone" type="tel" placeholder="مثال: 0612345678"
                            value={phone} onChange={(e) => setPhone(e.target.value)} required
                        />
                    </div>

                    <hr className="my-6" />

                    <h2 className="text-2xl font-semibold mb-6">2. طريقة الدفع</h2>
                    <div className="bg-gray-100 border-2 border-blue-500 rounded p-4">
                        <p className="font-bold">الدفع عند الاستلام</p>
                        <p className="text-sm text-gray-600">سيتم الدفع نقداً لمندوب التوصيل عند استلامك للطلب.</p>
                    </div>

                    {error && <p className="text-red-500 text-center font-bold mt-4">{error}</p>}

                    <div className="mt-8">
                        <button
                            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded focus:outline-none focus:shadow-outline w-full text-lg disabled:bg-gray-400"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'جاري إرسال الطلب...' : 'تأكيد الطلب'}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}