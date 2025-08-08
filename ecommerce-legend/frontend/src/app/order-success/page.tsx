import Link from 'next/link';

export default function OrderSuccessPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center text-center p-8">
            <h1 className="text-4xl font-bold text-green-600 mb-4">شكراً لك!</h1>
            <p className="text-xl text-gray-700 mb-8">لقد تم استلام طلبك بنجاح وسنقوم بمعالجته قريباً.</p>
            <Link href="/" className="bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition-colors">
                العودة إلى الصفحة الرئيسية
            </Link>
        </main>
    );
}