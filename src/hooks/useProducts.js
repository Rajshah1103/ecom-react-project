import { useState, useEffect, useMemo } from 'react';
import { getProducts, searchProducts } from '../api/products';
import { useAbortController } from './useAbortController';
import { applyFilters, paginate } from '../utils/filters';

export const useProducts = ({ q = '', category = '', minPrice = '', maxPrice = '', brands = [], page = 1 } = {}) => {
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getSignal = useAbortController();

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);
            setAllProducts([]);
            const signal = getSignal();
            const data = q
                ? await searchProducts({ q, limit: 0 }, { signal })
                : await getProducts({ category, limit: 0 }, { signal });
            setAllProducts(data.products ?? []);
            setLoading(false);
        } catch (err) {
            if (err.message === 'canceled') return;
            setError(err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [q, category]); // eslint-disable-line react-hooks/exhaustive-deps

    const uniqueBrands = useMemo(
        () => [...new Set(allProducts.map((p) => p.brand).filter(Boolean))].sort(),
        [allProducts],
    );

    const filtered = useMemo(
        () => applyFilters(allProducts, { minPrice, maxPrice, brands }),
        [allProducts, minPrice, maxPrice, brands],
    );

    const { items: products, totalPages } = useMemo(
        () => paginate(filtered, page),
        [filtered, page],
    );

    return { products, totalPages, total: filtered.length, uniqueBrands, loading, error };
};
