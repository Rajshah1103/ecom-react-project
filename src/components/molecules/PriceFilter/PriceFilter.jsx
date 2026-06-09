import { useState } from 'react';
import { Button } from '../../atoms';

const PriceFilter = ({ minPrice, maxPrice, onApply }) => {
    const [min, setMin] = useState(minPrice);
    const [max, setMax] = useState(maxPrice);

    const handleApply = () => {
        onApply({ minPrice: min, maxPrice: max });
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleApply();
    };

    return (
        <fieldset>
            <legend className='text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider'>
                Price Range
            </legend>
            <div className='flex gap-2 items-center'>
                <input
                    type='number'
                    placeholder='Min'
                    value={min}
                    min={0}
                    onChange={(e) => setMin(e.target.value)}
                    onKeyDown={handleKeyDown}
                    aria-label='Minimum price'
                    className='w-full border border-gray-300 rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
                <span className='text-gray-400 shrink-0 text-sm' aria-hidden='true'>–</span>
                <input
                    type='number'
                    placeholder='Max'
                    value={max}
                    min={0}
                    onChange={(e) => setMax(e.target.value)}
                    onKeyDown={handleKeyDown}
                    aria-label='Maximum price'
                    className='w-full border border-gray-300 rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
            </div>
            <Button className='mt-2 w-full' size='sm' onClick={handleApply}>
                Apply
            </Button>
        </fieldset>
    );
};

export default PriceFilter;
