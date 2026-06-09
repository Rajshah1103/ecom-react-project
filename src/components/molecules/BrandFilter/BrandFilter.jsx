const BrandFilter = ({ brands, selected, onChange }) => {
    if (brands.length === 0) return null;

    const toggle = (brand) => {
        if (selected.includes(brand)) {
            onChange(selected.filter((b) => b !== brand));
        } else {
            onChange([...selected, brand]);
        }
    };

    return (
        <fieldset>
            <legend className='text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider'>
                Brands
            </legend>
            <ul className='space-y-1.5 max-h-52 overflow-y-auto pr-1' role='list'>
                {brands.map((brand) => (
                    <li key={brand}>
                        <label className='flex items-center gap-2 cursor-pointer group'>
                            <input
                                type='checkbox'
                                checked={selected.includes(brand)}
                                onChange={() => toggle(brand)}
                                aria-label={`Filter by brand: ${brand}`}
                                className='h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer'
                            />
                            <span className='text-sm text-gray-700 group-hover:text-gray-900'>
                                {brand}
                            </span>
                        </label>
                    </li>
                ))}
            </ul>
        </fieldset>
    );
};

export default BrandFilter;
