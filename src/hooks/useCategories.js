import { useState, useEffect } from 'react';
import { getCategories } from '../api/products';
import { useAbortController } from './useAbortController';

export const useCategories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getSignal = useAbortController();

    const fetchCategories = async () => {
        try {
            setLoading(true);
            setError(null);
            const signal = getSignal();
            const data = await getCategories({ signal });
            setCategories(data);
            setLoading(false);
        } catch (err) {
            if (err.message === 'canceled') return;
            setError(err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return { categories, loading, error };
};
