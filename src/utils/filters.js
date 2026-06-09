export const PAGE_SIZE = 12;

export function applyFilters(products, { minPrice, maxPrice, brands }) {
    const min = minPrice !== '' ? Number(minPrice) : null;
    const max = maxPrice !== '' ? Number(maxPrice) : null;
    const activeBrands = brands?.length > 0 ? brands : null;

    return products.filter((p) => {
        if (min !== null && p.price < min) return false;
        if (max !== null && p.price > max) return false;
        if (activeBrands && !activeBrands.includes(p.brand)) return false;
        return true;
    });
}

export function paginate(items, page) {
    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * PAGE_SIZE;
    return { items: items.slice(start, start + PAGE_SIZE), totalPages };
}
