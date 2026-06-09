import { useRef, useEffect, useCallback } from 'react';

export const useAbortController = () => {
    const abortControllerRef = useRef(null);

    const getSignal = useCallback(() => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        const controller = new AbortController();
        abortControllerRef.current = controller;
        return controller.signal;
    }, []);

    useEffect(() => {
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);

    return getSignal;
};
