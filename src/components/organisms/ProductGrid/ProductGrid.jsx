import { SkeletonCard } from '../../atoms';
import { ProductCard } from '../../molecules';

const SKELETON_COUNT = 12;

const ProductGrid = ({ products, loading, error, total }) => {
    if (error) {
        return (
            <div className='flex items-center justify-center min-h-[400px]'>
                <div className='text-center'>
                    <p className='text-red-500 font-semibold text-lg'>Failed to load products</p>
                    <p className='text-gray-500 text-sm mt-1'>{error}</p>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
                {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className='flex items-center justify-center min-h-[400px]'>
                <div className='text-center'>
                    <p className='text-4xl mb-3'>🔍</p>
                    <p className='text-gray-700 font-semibold'>No products match your filters</p>
                    <p className='text-gray-400 text-sm mt-1'>Try adjusting or clearing the filters</p>
                </div>
            </div>
        );
    }

    return (
        <div>
            <p className='text-sm text-gray-500 mb-3' aria-live='polite' aria-atomic='true'>
                {total} result{total !== 1 ? 's' : ''}
            </p>
            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductGrid;
