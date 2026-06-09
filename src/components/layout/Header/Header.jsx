import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDebounce } from '../../../hooks';

const Header = () => {
    const [params, setParams] = useSearchParams();
    const [inputValue, setInputValue] = useState(params.get('q') ?? '');
    const debouncedQ = useDebounce(inputValue, 300);
    const lastNavigatedQ = useRef(params.get('q') ?? '');

    // Keep input in sync with URL (browser back/forward)
    useEffect(() => {
        const urlQ = params.get('q') ?? '';
        lastNavigatedQ.current = urlQ;
        setInputValue(urlQ);
    }, [params]);

    // Update URL when debounced value settles — skip if already at this URL
    useEffect(() => {
        if (debouncedQ === lastNavigatedQ.current) return;
        lastNavigatedQ.current = debouncedQ;
        setParams((prev) => {
            const next = new URLSearchParams(prev);
            if (debouncedQ.trim()) {
                next.set('q', debouncedQ.trim());
            } else {
                next.delete('q');
            }
            next.set('page', '1');
            return next;
        });
    }, [debouncedQ]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleClear = () => {
        setInputValue('');
        setParams((prev) => {
            const next = new URLSearchParams(prev);
            next.delete('q');
            next.set('page', '1');
            return next;
        });
    };

    return (
        <header className='bg-gray-900 text-white fixed top-0 left-0 right-0 z-50 h-14 shadow-md'>
            <div className='max-w-full mx-auto px-4 h-full flex items-center gap-4'>
                <Link to='/' aria-label='ShopNow home' className='flex items-center gap-2 shrink-0'>
                    <svg viewBox='0 0 24 24' className='h-6 w-6' fill='none' stroke='currentColor' strokeWidth={2} aria-hidden='true'>
                        <path strokeLinecap='round' strokeLinejoin='round' d='M3 6h18M3 12h18M3 18h18' />
                    </svg>
                    <span className='font-bold text-lg tracking-tight hidden sm:block'>ShopNow</span>
                </Link>

                <div className='flex-1 max-w-xl mx-auto'>
                    <div className='relative'>
                        <svg
                            viewBox='0 0 24 24'
                            className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth={2}
                            aria-hidden='true'
                        >
                            <circle cx='11' cy='11' r='8' />
                            <path strokeLinecap='round' d='m21 21-4.35-4.35' />
                        </svg>
                        <input
                            type='text'
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder='Search products...'
                            aria-label='Search products'
                            className='w-full bg-white text-gray-900 placeholder-gray-400 rounded pl-9 pr-8 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                        />
                        {inputValue && (
                            <button
                                type='button'
                                onClick={handleClear}
                                aria-label='Clear search'
                                className='absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                            >
                                <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4' aria-hidden='true'>
                                    <path d='M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z' />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>

                <div className='flex items-center gap-3 shrink-0'>
                    <HeaderIconButton label='Cart'>
                        <path strokeLinecap='round' strokeLinejoin='round' d='M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z' />
                    </HeaderIconButton>
                    <HeaderIconButton label='Wishlist'>
                        <path strokeLinecap='round' strokeLinejoin='round' d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z' />
                    </HeaderIconButton>
                    <HeaderIconButton label='Account'>
                        <path strokeLinecap='round' strokeLinejoin='round' d='M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z' />
                    </HeaderIconButton>
                </div>
            </div>
        </header>
    );
};

const HeaderIconButton = ({ label, children }) => (
    <button aria-label={label} className='p-1.5 rounded-full hover:bg-gray-700 transition-colors'>
        <svg viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth={1.5} aria-hidden='true'>
            {children}
        </svg>
    </button>
);

export default Header;
