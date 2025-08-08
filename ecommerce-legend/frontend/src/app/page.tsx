import Link from 'next/link';

interface Category {
  id: number;
  name: string;
  slug: string;
}

async function getCategories() {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/categories', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('Failed to fetch categories');
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return []; // إرجاع مصفوفة فارغة في حالة الخطأ
  }
}

export default async function Home() {
  const categories: Category[] = await getCategories();

  return (
    <main className="container mx-auto p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">أهلاً بك في متجرنا الخرافي</h1>
        <p className="text-lg text-gray-600">اكتشف أفضل المنتجات في كل الأقسام</p>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-6">الأقسام</h2>
        {categories.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link 
                key={category.id} 
                href={`/categories/${category.slug}`}
                className="block p-6 bg-white rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-center">{category.name}</h3>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">لا توجد أقسام لعرضها حالياً.</p>
        )}
      </div>
    </main>
  );
}