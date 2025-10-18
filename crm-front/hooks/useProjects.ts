import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.warn('No token found');
        return [];
      }

      try {
        const response = await api.get('/projet', {
          headers: { Authorization: `Bearer ${token}` },
        });

        console.log('📦 Projects Response:', response.data); // 👈 Log response

        // If the response is wrapped in an object like { projets: [...] }
        if (Array.isArray(response.data)) return response.data;
        if (response.data && typeof response.data === 'object') return [response.data];

        return [];
      } catch (error) {
        console.error('❌ Error fetching projects:', error);
        return [];
      }
    },
    staleTime: 1000 * 60 * 5,
  });
}

