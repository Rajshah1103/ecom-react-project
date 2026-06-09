const buildPageList = (current, total) => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

    const pages = [1];
    if (current > 3) pages.push('...');
    for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) {
        pages.push(p);
    }
    if (current < total - 2) pages.push('...');
    pages.push(total);
    return pages;
};

const NavButton = ({ onClick, disabled, ariaLabel, children }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        className='flex items-center gap-1 px-3 h-9 rounded-lg text-sm font-medium text-gray-700 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all'
    >
        {children}
    </button>
);

const Pagination = ({ page, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    return (
        <nav aria-label='Pagination' className='flex items-center justify-center gap-1 py-6'>
            <NavButton
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                ariaLabel='Go to previous page'
            >
                <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4' aria-hidden='true'>
                    <path fillRule='evenodd' d='M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z' clipRule='evenodd' />
                </svg>
                <span className='hidden sm:inline'>Previous</span>
            </NavButton>

            {/* Desktop page numbers */}
            <div className='hidden sm:flex items-center gap-1' role='list'>
                {buildPageList(page, totalPages).map((p, i) =>
                    p === '...' ? (
                        <span key={`e-${i}`} className='px-2 text-gray-400 text-sm' aria-hidden='true'>…</span>
                    ) : (
                        <button
                            key={p}
                            onClick={() => onPageChange(p)}
                            aria-label={`Go to page ${p}`}
                            aria-current={p === page ? 'page' : undefined}
                            className={`min-w-[36px] h-9 px-2 rounded-lg text-sm font-medium transition-all ${
                                p === page
                                    ? 'bg-blue-600 text-white shadow-sm'
                                    : 'text-gray-600 hover:bg-white hover:shadow-sm hover:border hover:border-gray-200'
                            }`}
                        >
                            {p}
                        </button>
                    ),
                )}
            </div>

            {/* Mobile page indicator */}
            <div className='sm:hidden flex items-center gap-2 px-3' aria-live='polite' aria-atomic='true'>
                <span className='text-sm text-gray-600'>
                    Page <span className='font-semibold text-gray-900'>{page}</span> of{' '}
                    <span className='font-semibold text-gray-900'>{totalPages}</span>
                </span>
            </div>

            <NavButton
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages}
                ariaLabel='Go to next page'
            >
                <span className='hidden sm:inline'>Next</span>
                <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4' aria-hidden='true'>
                    <path fillRule='evenodd' d='M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z' clipRule='evenodd' />
                </svg>
            </NavButton>
        </nav>
    );
};

export default Pagination;
