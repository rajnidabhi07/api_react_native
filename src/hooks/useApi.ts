import { useState } from 'react';
import { AxiosResponse } from 'axios';

// Generic type
type ApiFunction<T, Args extends any[]> = (
  ...args: Args
) => Promise<AxiosResponse<T>>;

const useApi = <T, Args extends any[]>(apiFunc: ApiFunction<T, Args>) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<unknown>(null);

  const request = async (...args: Args): Promise<T | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiFunc(...args);
      return response.data;
    } catch (err) {
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, request };
};

export default useApi;
