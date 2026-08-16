import { useState, useEffect } from 'react';
import { categoriesAPI, handleApiError } from '../services/api';
import { toast } from 'react-hot-toast';

const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await categoriesAPI.getAll();
      setCategories(data);
    } catch (err) {
      setError(handleApiError(err));
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return { categories, loading, error, refetch: fetchCategories };
};

const useCategory = (slug) => {
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategory = async () => {
    if (!slug) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await categoriesAPI.getBySlug(slug);
      setCategory(data);
    } catch (err) {
      setError(handleApiError(err));
      toast.error('Failed to load category');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategory();
  }, [slug]);

  return { category, loading, error, refetch: fetchCategory };
};

export { useCategories, useCategory };
