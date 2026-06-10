import { useState, useEffect } from 'react';
import api from '../api/axios';
import type { Article } from '../types/Index';

const useArticles = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading,  setLoading]  = useState(false);
    const [error,    setError]    = useState('');
    const [sort,     setSort]     = useState('created_at');

    const fetchArticles = async (sortBy: string = 'created_at') => {
    setLoading(true);
    setError('');
    try {
        const res = await api.get(`/articles?sort=${sortBy}`);
        setArticles(res.data.articles);
    } catch {
        setError('Erreur lors du chargement des articles');
    } finally {
        setLoading(false);
    }
};

    const likeArticle = async (id: number) => {
        try {
            await api.post(`/articles/${id}/like`);
            fetchArticles(sort);
        } catch (error: any) {
            throw new Error(error.response?.data?.message);
        }
    };

    

    useEffect(() => {
        fetchArticles(sort);
    }, [sort]);

    return {
        articles,
        loading,
        error,
        sort,
        setSort,
        fetchArticles,
        likeArticle,
    };
};

export default useArticles;