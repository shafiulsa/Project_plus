'use client';

import { useState, useCallback } from 'react';
import api from '@/lib/api';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const fetchData = useCallback(async (endpoint, options = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api({
        url: endpoint,
        ...options
      });
      setData(response.data);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const postData = useCallback(async (endpoint, data) => {
    return fetchData(endpoint, {
      method: 'POST',
      data
    });
  }, [fetchData]);

  const putData = useCallback(async (endpoint, data) => {
    return fetchData(endpoint, {
      method: 'PUT',
      data
    });
  }, [fetchData]);

  const deleteData = useCallback(async (endpoint) => {
    return fetchData(endpoint, {
      method: 'DELETE'
    });
  }, [fetchData]);

  return {
    loading,
    error,
    data,
    fetchData,
    postData,
    putData,
    deleteData,
    reset: () => {
      setError(null);
      setData(null);
    }
  };
};