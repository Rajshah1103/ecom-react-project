import { useState, useEffect, useMemo } from 'react';
import { getProducts, searchProducts } from '../api/products';
import { useAbortController } from './useAbortController';
import { applyFilters, paginate, PAGE_SIZE } from '../utils/filters';

export const useProducts = ({
    q = '',
    category = '',
    minPrice = '',
    maxPrice = '',
    brands = [],
    page = 1,
} = {}) => {
    const [allProducts, setAllProducts] = useState([]);
    const [serverTotal, setServerTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getSignal = useAbortController();

    // Brand/price filtering happens client-side — switching modes triggers a re-fetch
    const hasClientFilters = brands.length > 0 || minPrice !== '' || maxPrice !== '';

    // When client filters are active, page changes don't need a new network call;
    // lock effectivePage to 'all' so the effect ignores page changes in that mode.
    const effectivePage = hasClientFilters ? 'all' : page;

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);
            setAllProducts([]);
            const signal = getSignal();

            if (hasClientFilters) {
                // Fetch entire dataset so brand/price filters can run in memory
                const data = q
                    ? await searchProducts({ q, limit: 0 }, { signal })
                    : await getProducts({ category, limit: 0 }, { signal });
                setAllProducts(data.products ?? []);
            } else {
                // No client filters — let the server paginate
                const skip = (page - 1) * PAGE_SIZE;
                const data = q
                    ? await searchProducts({ q, limit: PAGE_SIZE, skip }, { signal })
                    : await getProducts({ category, limit: PAGE_SIZE, skip }, { signal });
                setAllProducts(data.products ?? []);
                setServerTotal(data.total ?? 0);
            }

            setLoading(false);
        } catch (err) {
            if (err.message === 'canceled') return;
            setError(err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [q, category, effectivePage]); // eslint-disable-line react-hooks/exhaustive-deps

    const uniqueBrands = useMemo(
        () => [...new Set(allProducts.map((p) => p.brand).filter(Boolean))].sort(),
        [allProducts],
    );

    const filtered = useMemo(
        () => (hasClientFilters ? applyFilters(allProducts, { minPrice, maxPrice, brands }) : allProducts),
        [allProducts, minPrice, maxPrice, brands, hasClientFilters],
    );

    const { items: products, totalPages } = useMemo(() => {
        if (hasClientFilters) return paginate(filtered, page);
        return {
            items: filtered,
            totalPages: Math.max(1, Math.ceil(serverTotal / PAGE_SIZE)),
        };
    }, [filtered, page, hasClientFilters, serverTotal]);

    return {
        products,
        totalPages,
        total: hasClientFilters ? filtered.length : serverTotal,
        uniqueBrands,
        loading,
        error,
    };
};
