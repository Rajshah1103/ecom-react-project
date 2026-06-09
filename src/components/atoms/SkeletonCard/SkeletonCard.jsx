const SkeletonCard = () => {
    return (
        <div className='bg-white rounded-lg shadow-sm overflow-hidden animate-pulse'>
            <div className='aspect-square bg-gray-200' />
            <div className='p-3 space-y-2.5'>
                <div className='h-3 bg-gray-200 rounded w-full' />
                <div className='h-3 bg-gray-200 rounded w-4/5' />
                <div className='h-4 bg-gray-200 rounded w-1/3 mt-1' />
                <div className='flex gap-1 mt-1'>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className='h-3.5 w-3.5 bg-gray-200 rounded-sm' />
                    ))}
                    <div className='h-3.5 w-8 bg-gray-200 rounded ml-1' />
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;
