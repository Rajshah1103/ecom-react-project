import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProductDetail, useProducts } from '../../hooks';
import { Spinner, StarRating } from '../../components/atoms';
import { ProductCard } from '../../components/molecules';

// ─── Image Carousel ─────────────────────────────────────────────────────────

const ImageCarousel = ({ images, title }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [imgLoaded, setImgLoaded] = useState(false);

    const prev = () => setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    const next = () => setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

    const handleThumb = (i) => {
        setActiveIndex(i);
        setImgLoaded(false);
    };

    return (
        <div className='flex flex-col gap-3' role='region' aria-label='Product images'>
            {/* Main image */}
            <div className='relative aspect-square rounded-2xl bg-white border border-gray-100 overflow-hidden shadow-sm'>
                {!imgLoaded && <div className='absolute inset-0 bg-gray-100 animate-pulse' aria-hidden='true' />}
                <img
                    key={activeIndex}
                    src={images[activeIndex]}
                    alt={`${title} — image ${activeIndex + 1} of ${images.length}`}
                    onLoad={() => setImgLoaded(true)}
                    className={`w-full h-full object-contain p-6 transition-opacity duration-300 ${
                        imgLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                />

                {images.length > 1 && (
                    <>
                        <button
                            onClick={prev}
                            aria-label='Previous image'
                            className='absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-md rounded-full p-2 transition-all hover:scale-105'
                        >
                            <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4 text-gray-700' aria-hidden='true'>
                                <path fillRule='evenodd' d='M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z' clipRule='evenodd' />
                            </svg>
                        </button>
                        <button
                            onClick={next}
                            aria-label='Next image'
                            className='absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-md rounded-full p-2 transition-all hover:scale-105'
                        >
                            <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4 text-gray-700' aria-hidden='true'>
                                <path fillRule='evenodd' d='M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z' clipRule='evenodd' />
                            </svg>
                        </button>

                        {/* Dot indicators */}
                        <div className='absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5' role='tablist' aria-label='Image navigation'>
                            {images.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleThumb(i)}
                                    role='tab'
                                    aria-selected={i === activeIndex}
                                    aria-label={`Image ${i + 1} of ${images.length}`}
                                    className={`rounded-full transition-all ${
                                        i === activeIndex ? 'w-5 h-2 bg-blue-600' : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                                    }`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className='flex gap-2 overflow-x-auto pb-1' role='list' aria-label='Image thumbnails'>
                    {images.map((src, i) => (
                        <button
                            key={i}
                            onClick={() => handleThumb(i)}
                            role='listitem'
                            aria-label={`View image ${i + 1}`}
                            aria-pressed={i === activeIndex}
                            className={`shrink-0 h-16 w-16 rounded-xl border-2 overflow-hidden bg-white transition-all ${
                                i === activeIndex
                                    ? 'border-blue-600 shadow-md'
                                    : 'border-gray-100 hover:border-gray-300'
                            }`}
                        >
                            <img src={src} alt='' className='w-full h-full object-contain p-1.5' />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

// ─── Rating Breakdown ────────────────────────────────────────────────────────

const RatingBar = ({ label, pct }) => (
    <div className='flex items-center gap-2 text-sm'>
        <span className='w-6 text-gray-500 text-right'>{label}</span>
        <svg viewBox='0 0 12 12' fill='currentColor' className='h-3 w-3 text-yellow-400 shrink-0'>
            <path d='M6 .5l1.545 3.13 3.455.502-2.5 2.436.59 3.44L6 8.345l-3.09 1.663.59-3.44L1 4.132l3.455-.502z' />
        </svg>
        <div className='flex-1 bg-gray-200 rounded-full h-1.5 overflow-hidden'>
            <div className='bg-yellow-400 h-full rounded-full' style={{ width: `${pct}%` }} />
        </div>
        <span className='w-8 text-xs text-gray-400'>{pct}%</span>
    </div>
);

// ─── Related Products ────────────────────────────────────────────────────────

const RelatedProducts = ({ category, currentId }) => {
    const { products, loading } = useProducts({ q: '', category, page: 1 });

    const related = products.filter((p) => p.id !== Number(currentId)).slice(0, 4);
    if (loading || related.length === 0) return null;

    return (
        <div className='mt-8'>
            <h2 className='text-lg font-bold text-gray-900 mb-4'>You May Also Like</h2>
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
                {related.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
};

// ─── Main Page ───────────────────────────────────────────────────────────────

const DetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { product, loading, error } = useProductDetail(id);
    const [quantity, setQuantity] = useState(1);
    const [addedToCart, setAddedToCart] = useState(false);

    if (loading) {
        return (
            <div className='flex items-center justify-center min-h-screen pt-14 bg-slate-100'>
                <Spinner size='lg' />
            </div>
        );
    }

    if (error) {
        return (
            <div className='flex items-center justify-center min-h-screen pt-14 bg-slate-100'>
                <div className='text-center'>
                    <p className='text-red-500 font-semibold text-lg'>Failed to load product</p>
                    <p className='text-gray-500 text-sm mt-1'>{error}</p>
                    <button onClick={() => navigate(-1)} className='mt-4 text-blue-600 hover:underline text-sm'>
                        ← Go back
                    </button>
                </div>
            </div>
        );
    }

    if (!product) return null;

    const {
        title, price, rating, description, brand, category,
        thumbnail, images = [], stock, discountPercentage,
        reviews = [], tags = [], minimumOrderQuantity,
    } = product;

    const displayImages = images.length > 0 ? images : [thumbnail];
    const originalPrice = discountPercentage > 0
        ? (price / (1 - discountPercentage / 100)).toFixed(2)
        : null;
    const savings = originalPrice ? (originalPrice - price).toFixed(2) : null;
    const isOutOfStock = stock !== undefined && stock === 0;

    const handleAddToCart = () => {
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 2000);
    };

    const avgRating = reviews.length > 0
        ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
        : rating;

    return (
        <div className='pt-14 min-h-screen bg-slate-100'>
            <div className='max-w-6xl mx-auto px-4 py-6'>

                {/* Breadcrumb */}
                <nav className='flex items-center gap-2 text-sm text-gray-500 mb-5'>
                    <Link to='/' className='hover:text-blue-600 transition-colors'>Home</Link>
                    <span>/</span>
                    <Link to={`/?category=${category}`} className='hover:text-blue-600 transition-colors capitalize'>
                        {category}
                    </Link>
                    <span>/</span>
                    <span className='text-gray-800 font-medium truncate max-w-[180px]'>{title}</span>
                </nav>

                {/* Back button */}
                <button
                    onClick={() => navigate(-1)}
                    className='flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 mb-5 group transition-colors'
                >
                    <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4 group-hover:-translate-x-0.5 transition-transform'>
                        <path fillRule='evenodd' d='M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z' clipRule='evenodd' />
                    </svg>
                    Back to results
                </button>

                {/* Main card */}
                <div className='bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden'>
                    <div className='flex flex-col lg:flex-row gap-0'>

                        {/* Left — Carousel */}
                        <div className='lg:w-[45%] p-6 bg-gray-50/50 border-b lg:border-b-0 lg:border-r border-gray-100'>
                            <ImageCarousel images={displayImages} title={title} />
                        </div>

                        {/* Right — Info */}
                        <div className='flex-1 p-6 lg:p-8 flex flex-col'>

                            {/* Brand + tags */}
                            <div className='flex items-center gap-2 flex-wrap mb-2'>
                                {brand && (
                                    <span className='text-xs font-semibold text-blue-600 uppercase tracking-wider'>
                                        {brand}
                                    </span>
                                )}
                                {tags?.map((tag) => (
                                    <span key={tag} className='text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full'>
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            <h1 className='text-2xl font-bold text-gray-900 leading-snug'>{title}</h1>

                            {/* Rating row */}
                            <div className='flex items-center gap-3 mt-2'>
                                <StarRating rating={Number(avgRating)} count={reviews.length} />
                                <span className='text-sm text-gray-500'>{avgRating} out of 5</span>
                            </div>

                            <div className='h-px bg-gray-100 my-4' />

                            {/* Price block */}
                            <div className='flex items-end gap-3 flex-wrap'>
                                <span className='text-4xl font-black text-gray-900'>${price}</span>
                                {originalPrice && (
                                    <div className='flex flex-col'>
                                        <span className='text-sm text-gray-400 line-through'>${originalPrice}</span>
                                        <span className='text-sm font-semibold text-green-600'>
                                            Save ${savings} ({Math.round(discountPercentage)}% off)
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Stock status */}
                            <div className='mt-3'>
                                {isOutOfStock ? (
                                    <span className='inline-flex items-center gap-1.5 text-sm font-medium text-red-600'>
                                        <span className='w-2 h-2 rounded-full bg-red-500' />
                                        Out of Stock
                                    </span>
                                ) : stock !== undefined && stock <= 10 ? (
                                    <span className='inline-flex items-center gap-1.5 text-sm font-medium text-orange-600'>
                                        <span className='w-2 h-2 rounded-full bg-orange-500' />
                                        Only {stock} left in stock — order soon
                                    </span>
                                ) : (
                                    <span className='inline-flex items-center gap-1.5 text-sm font-medium text-green-600'>
                                        <span className='w-2 h-2 rounded-full bg-green-500' />
                                        In Stock
                                    </span>
                                )}
                            </div>

                            <div className='h-px bg-gray-100 my-4' />

                            {/* Description */}
                            <p className='text-sm text-gray-600 leading-relaxed'>{description}</p>

                            <div className='mt-auto pt-6'>
                                {/* Quantity selector */}
                                {!isOutOfStock && (
                                    <div className='flex items-center gap-3 mb-4'>
                                        <span className='text-sm font-medium text-gray-700'>Qty:</span>
                                        <div className='flex items-center border border-gray-200 rounded-lg overflow-hidden' role='group' aria-label='Quantity selector'>
                                            <button
                                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                                aria-label='Decrease quantity'
                                                className='px-3 py-2 hover:bg-gray-50 text-gray-600 transition-colors text-lg leading-none'
                                            >
                                                −
                                            </button>
                                            <span
                                                className='px-4 py-2 text-sm font-semibold text-gray-900 min-w-[40px] text-center border-x border-gray-200'
                                                aria-live='polite'
                                                aria-label={`Quantity: ${quantity}`}
                                            >
                                                {quantity}
                                            </span>
                                            <button
                                                onClick={() => setQuantity((q) => Math.min(stock ?? 99, q + 1))}
                                                aria-label='Increase quantity'
                                                className='px-3 py-2 hover:bg-gray-50 text-gray-600 transition-colors text-lg leading-none'
                                            >
                                                +
                                            </button>
                                        </div>
                                        {minimumOrderQuantity > 1 && (
                                            <span className='text-xs text-gray-400'>Min. order: {minimumOrderQuantity}</span>
                                        )}
                                    </div>
                                )}

                                {/* CTA buttons */}
                                <div className='flex gap-3 flex-col sm:flex-row'>
                                    <button
                                        onClick={handleAddToCart}
                                        disabled={isOutOfStock}
                                        aria-label={isOutOfStock ? 'Out of stock' : addedToCart ? 'Added to cart' : 'Add to cart'}
                                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                                            addedToCart
                                                ? 'bg-green-500 text-white'
                                                : isOutOfStock
                                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg active:scale-95'
                                        }`}
                                    >
                                        {addedToCart ? (
                                            <>
                                                <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4'>
                                                    <path fillRule='evenodd' d='M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z' clipRule='evenodd' />
                                                </svg>
                                                Added to Cart!
                                            </>
                                        ) : (
                                            <>
                                                <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4'>
                                                    <path d='M1 1.75A.75.75 0 011.75 1h1.628a1.75 1.75 0 011.734 1.51L5.17 3a65.25 65.25 0 0113.36 1.412.75.75 0 01.58.875 48.645 48.645 0 01-1.618 6.2.75.75 0 01-.712.513H6a2.5 2.5 0 00-2.5 2.5v.75H11.5a.75.75 0 010 1.5H3a.75.75 0 010-1.5h.375v-.75A3.5 3.5 0 015.75 12.83L5.61 12H5a.75.75 0 01-.74-.627l-1.41-8.898A.25.25 0 002.378 2.5H1.75A.75.75 0 011 1.75z' />
                                                </svg>
                                                Add to Cart
                                            </>
                                        )}
                                    </button>
                                    <button className='flex-1 py-3 px-6 rounded-xl font-semibold text-sm border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors active:scale-95'>
                                        Buy Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reviews section */}
                {reviews.length > 0 && (
                    <div className='mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8'>
                        <div className='flex flex-col sm:flex-row sm:items-start gap-6 mb-6'>
                            <div className='text-center'>
                                <p className='text-6xl font-black text-gray-900'>{avgRating}</p>
                                <StarRating rating={Number(avgRating)} />
                                <p className='text-sm text-gray-500 mt-1'>{reviews.length} reviews</p>
                            </div>
                            <div className='flex-1 space-y-1.5'>
                                {[5, 4, 3, 2, 1].map((star) => {
                                    const count = reviews.filter((r) => r.rating === star).length;
                                    const pct = Math.round((count / reviews.length) * 100);
                                    return <RatingBar key={star} label={star} pct={pct} />;
                                })}
                            </div>
                        </div>

                        <div className='space-y-4'>
                            {reviews.map((review, i) => (
                                <div key={i} className='border-t border-gray-100 pt-4 first:border-0 first:pt-0'>
                                    <div className='flex items-start justify-between gap-2'>
                                        <div className='flex items-center gap-2'>
                                            <div className='h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold'>
                                                {review.reviewerName?.[0]?.toUpperCase()}
                                            </div>
                                            <div>
                                                <p className='text-sm font-semibold text-gray-800'>{review.reviewerName}</p>
                                                <p className='text-xs text-gray-400'>
                                                    {review.date ? new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : ''}
                                                </p>
                                            </div>
                                        </div>
                                        <StarRating rating={review.rating} />
                                    </div>
                                    <p className='mt-2 text-sm text-gray-600 leading-relaxed'>{review.comment}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Related products */}
                {category && <RelatedProducts category={category} currentId={id} />}
            </div>
        </div>
    );
};

export default DetailPage;
