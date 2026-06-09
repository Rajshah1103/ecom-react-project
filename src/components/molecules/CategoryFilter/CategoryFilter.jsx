const CategoryFilter = ({ categories, selected, onChange }) => {
    return (
        <fieldset>
            <legend className='text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider'>
                Categories
            </legend>
            <ul className='space-y-1.5 max-h-52 overflow-y-auto pr-1' role='list'>
                {categories.map((cat) => {
                    const slug = cat.slug ?? cat;
                    const name = cat.name ?? cat;
                    const isChecked = selected === slug;

                    return (
                        <li key={slug}>
                            <label className='flex items-center gap-2 cursor-pointer group'>
                                <input
                                    type='checkbox'
                                    checked={isChecked}
                                    onChange={() => onChange(isChecked ? '' : slug)}
                                    aria-label={`Filter by category: ${name}`}
                                    className='h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer'
                                />
                                <span className='text-sm text-gray-700 group-hover:text-gray-900 capitalize'>
                                    {name}
                                </span>
                            </label>
                        </li>
                    );
                })}
            </ul>
        </fieldset>
    );
};

export default CategoryFilter;
