import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../../hooks';
import { FilterPanel, ProductGrid } from '../../components/organisms';
import { Pagination } from '../../components/molecules';

const ListingPage = () => {
    const [params, setParams] = useSearchParams();
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

    const q = params.get('q') ?? '';
    const category = params.get('category') ?? '';
    const minPrice = params.get('minPrice') ?? '';
    const maxPrice = params.get('maxPrice') ?? '';
    const brands = params.get('brands') ? params.get('brands').split(',') : [];
    const page = Number(params.get('page') ?? '1');

    const { products, totalPages, total, uniqueBrands, loading, error } = useProducts({
        q,
        category,
        minPrice,
        maxPrice,
        brands,
        page,
    });

    const handlePageChange = (newPage) => {
        setParams((prev) => {
            const next = new URLSearchParams(prev);
            next.set('page', String(newPage));
            return next;
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const activeFilterCount = [category, minPrice || maxPrice, brands.length > 0].filter(Boolean).length;

    return (
        <div className='flex pt-14 min-h-screen bg-slate-100'>
            <FilterPanel
                uniqueBrands={uniqueBrands}
                isOpen={mobileFilterOpen}
                onClose={() => setMobileFilterOpen(false)}
            />

            <main className='flex-1 min-w-0 lg:ml-60'>
                {/* Mobile filter bar */}
                <div className='lg:hidden sticky top-14 z-30 bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between'>
                    <button
                        onClick={() => setMobileFilterOpen(true)}
                        className='flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors'
                    >
                        <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4'>
                            <path fillRule='evenodd' d='M2.628 1.601C5.028 1.206 7.49 1 10 1s4.973.206 7.372.601a.75.75 0 01.628.74v2.288a2.25 2.25 0 01-.659 1.59l-4.682 4.683a2.25 2.25 0 00-.659 1.59v3.037c0 .684-.31 1.33-.844 1.757l-1.937 1.55A.75.75 0 018 18.25v-5.757a2.25 2.25 0 00-.659-1.591L2.659 6.22A2.25 2.25 0 012 4.629V2.34a.75.75 0 01.628-.74z' clipRule='evenodd' />
                        </svg>
                        Filters
                        {activeFilterCount > 0 && (
                            <span className='bg-blue-600 text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center'>
                                {activeFilterCount}
                            </span>
                        )}
                    </button>
                    <span className='text-sm text-gray-500'>{total} products</span>
                </div>

                <div className='px-4 sm:px-6 py-6'>
                    <ProductGrid
                        products={products}
                        loading={loading}
                        error={error}
                        total={total}
                    />
                    <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
                </div>
            </main>
        </div>
    );
};

export default ListingPage;
