import { useState } from 'react';
import { Link } from 'react-router-dom';
import { StarRating } from '../../atoms';

const ProductCard = ({ product }) => {
    const { id, title, price, rating, thumbnail, discountPercentage, brand, stock } = product;
    const [imgLoaded, setImgLoaded] = useState(false);

    const originalPrice =
        discountPercentage > 0 ? (price / (1 - discountPercentage / 100)).toFixed(2) : null;

    const isLowStock = stock !== undefined && stock > 0 && stock <= 5;
    const isOutOfStock = stock !== undefined && stock === 0;

    return (
        <Link
            to={`/product/${id}`}
            className='bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col group'
        >
            {/* Image */}
            <div className='relative aspect-square overflow-hidden bg-gray-50'>
                {!imgLoaded && (
                    <div className='absolute inset-0 bg-gray-100 animate-pulse' />
                )}
                <img
                    src={thumbnail}
                    alt={title}
                    loading='lazy'
                    onLoad={() => setImgLoaded(true)}
                    className={`w-full h-full object-contain p-4 group-hover:scale-105 transition-all duration-300 ${
                        imgLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                />

                {/* Discount badge */}
                {discountPercentage > 0 && (
                    <span className='absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-md'>
                        -{Math.round(discountPercentage)}%
                    </span>
                )}

                {/* Stock badge */}
                {isOutOfStock && (
                    <span className='absolute top-2 right-2 bg-gray-700 text-white text-xs font-medium px-1.5 py-0.5 rounded-md'>
                        Sold Out
                    </span>
                )}
                {isLowStock && !isOutOfStock && (
                    <span className='absolute top-2 right-2 bg-orange-500 text-white text-xs font-medium px-1.5 py-0.5 rounded-md'>
                        Only {stock} left
                    </span>
                )}

                {/* Hover overlay */}
                <div className='absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-200 flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100'>
                    <span className='bg-white text-gray-900 text-xs font-semibold px-4 py-1.5 rounded-full shadow-md translate-y-2 group-hover:translate-y-0 transition-transform duration-200'>
                        View Details
                    </span>
                </div>
            </div>

            {/* Info */}
            <div className='p-3 flex flex-col gap-1.5 flex-1'>
                {brand && (
                    <p className='text-xs text-blue-600 font-medium uppercase tracking-wide truncate'>
                        {brand}
                    </p>
                )}

                <p className='text-sm font-medium text-gray-800 line-clamp-2 leading-snug flex-1'>
                    {title}
                </p>

                <div className='flex items-baseline gap-1.5 flex-wrap'>
                    <span className='text-base font-bold text-gray-900'>${price}</span>
                    {originalPrice && (
                        <span className='text-xs text-gray-400 line-through'>${originalPrice}</span>
                    )}
                </div>

                <StarRating rating={rating} />
            </div>
        </Link>
    );
};

export default ProductCard;
