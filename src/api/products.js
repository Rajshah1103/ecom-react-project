import axiosInstance from './axios';
import { ROUTES } from './routes';

export const getProducts = async ({ category, limit = 0, skip = 0 } = {}, { signal } = {}) => {
    const url = category
        ? `${ROUTES.PRODUCTS_BY_CATEGORY}/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`
        : `${ROUTES.PRODUCTS}?limit=${limit}&skip=${skip}`;

    const { data } = await axiosInstance.get(url, { signal });
    return data;
};

export const searchProducts = async ({ q, limit = 0, skip = 0 } = {}, { signal } = {}) => {
    const { data } = await axiosInstance.get(
        `${ROUTES.PRODUCTS_SEARCH}?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`,
        { signal },
    );
    return data;
};

export const getCategories = async ({ signal } = {}) => {
    const { data } = await axiosInstance.get(ROUTES.CATEGORIES, { signal });
    return data;
};

export const getProduct = async (id, { signal } = {}) => {
    const { data } = await axiosInstance.get(`${ROUTES.PRODUCT_BY_ID}/${id}`, { signal });
    return data;
};
