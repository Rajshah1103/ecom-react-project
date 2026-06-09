import { useSearchParams } from 'react-router-dom';
import { useCategories } from '../../../hooks';
import { Spinner } from '../../atoms';
import { CategoryFilter, PriceFilter, BrandFilter } from '../../molecules';

const FilterPanel = ({ uniqueBrands, isOpen, onClose }) => {
    const [params, setParams] = useSearchParams();
    const { categories, loading: categoriesLoading } = useCategories();

    const category = params.get('category') ?? '';
    const minPrice = params.get('minPrice') ?? '';
    const maxPrice = params.get('maxPrice') ?? '';
    const brands = params.get('brands') ? params.get('brands').split(',') : [];

    const hasActiveFilters = !!(category || minPrice || maxPrice || brands.length > 0);

    const updateParams = (updates) => {
        setParams((prev) => {
            const next = new URLSearchParams(prev);
            for (const [key, value] of Object.entries(updates)) {
                if (value === '' || value === null || (Array.isArray(value) && value.length === 0)) {
                    next.delete(key);
                } else {
                    next.set(key, Array.isArray(value) ? value.join(',') : value);
                }
            }
            next.set('page', '1');
            return next;
        });
        if (onClose) onClose();
    };

    const clearAllFilters = () => {
        setParams({ page: '1' });
        if (onClose) onClose();
    };

    const panelContent = (
        <div className='p-4'>
            <div className='flex items-center justify-between mb-5'>
                <h2 className='font-bold text-gray-900 text-base'>Filters</h2>
                <div className='flex items-center gap-3'>
                    {hasActiveFilters && (
                        <button
                            onClick={clearAllFilters}
                            className='text-xs text-blue-600 hover:text-blue-800 hover:underline transition-colors'
                        >
                            Clear all
                        </button>
                    )}
                    {onClose && (
                        <button onClick={onClose} aria-label='Close filters' className='text-gray-400 hover:text-gray-600 lg:hidden'>
                            <svg viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth={2} aria-hidden='true'>
                                <path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            <div className='space-y-5 divide-y divide-gray-100'>
                <div>
                    {categoriesLoading ? (
                        <div className='flex items-center gap-2 text-xs text-gray-400'>
                            <Spinner size='sm' />
                            Loading categories…
                        </div>
                    ) : (
                        <CategoryFilter
                            categories={categories}
                            selected={category}
                            onChange={(val) => updateParams({ category: val })}
                        />
                    )}
                </div>

                <div className='pt-4'>
                    <PriceFilter
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        onApply={({ minPrice: mn, maxPrice: mx }) =>
                            updateParams({ minPrice: mn, maxPrice: mx })
                        }
                    />
                </div>

                <div className='pt-4'>
                    <BrandFilter
                        brands={uniqueBrands}
                        selected={brands}
                        onChange={(val) => updateParams({ brands: val })}
                    />
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop: fixed sidebar */}
            <aside aria-label='Product filters' className='hidden lg:block fixed top-14 left-0 w-60 h-[calc(100vh-3.5rem)] overflow-y-auto bg-white border-r border-gray-200 z-40'>
                {panelContent}
            </aside>

            {/* Mobile: slide-in drawer */}
            {isOpen && (
                <div className='lg:hidden fixed inset-0 z-50 flex'>
                    <div className='fixed inset-0 bg-black/40' onClick={onClose} aria-hidden='true' />
                    <aside aria-label='Product filters' className='relative w-72 max-w-full bg-white h-full overflow-y-auto shadow-xl'>
                        {panelContent}
                    </aside>
                </div>
            )}
        </>
    );
};

export default FilterPanel;
