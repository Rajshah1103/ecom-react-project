import { useState, useEffect } from 'react';
import { getProduct } from '../api/products';
import { useAbortController } from './useAbortController';

export const useProductDetail = (id) => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getSignal = useAbortController();

    const fetchProduct = async () => {
        try {
            setLoading(true);
            setError(null);
            setProduct(null);
            const signal = getSignal();
            const data = await getProduct(id, { signal });
            setProduct(data);
            setLoading(false);
        } catch (err) {
            if (err.message === 'canceled') return;
            setError(err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchProduct();
    }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

    return { product, loading, error };
};
