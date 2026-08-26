import axios, { AxiosInstance } from 'axios';
import { getAccessToken } from './authService';
import { DynamicsListResponse } from '@/types/lead';

const API_URL = import.meta.env.VITE_DYNAMICS_API_URL as string;
const API_VERSION = (import.meta.env.VITE_DYNAMICS_API_VERSION as string) || 'v9.2';

if (!API_URL) {
  // eslint-disable-next-line no-console
  console.warn('VITE_DYNAMICS_API_URL não configurada. Defina o ambiente no arquivo .env.');
}

export const dynamicsClient: AxiosInstance = axios.create({
  baseURL: `${API_URL}/api/data/${API_VERSION}`,
  headers: {
    Accept: 'application/json',
    'OData-MaxVersion': '4.0',
    'OData-Version': '4.0',
    Prefer: 'odata.include-annotations="*"',
  },
});

dynamicsClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

dynamicsClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error?.message ?? error.message ?? 'Erro desconhecido na Web API do Dynamics';
    return Promise.reject(new Error(message));
  }
);

/**
 * Busca todas as páginas de um recurso da Web API do Dynamics,
 * seguindo automaticamente `@odata.nextLink` até esgotar os resultados.
 */
export async function fetchAllPages<T>(initialUrl: string): Promise<T[]> {
  const results: T[] = [];
  let nextUrl: string | undefined = initialUrl;

  while (nextUrl) {
    const isAbsolute = nextUrl.startsWith('http');
    const response: { data: DynamicsListResponse<T> } = isAbsolute
      ? await dynamicsClient.get<DynamicsListResponse<T>>(nextUrl, { baseURL: '' })
      : await dynamicsClient.get<DynamicsListResponse<T>>(nextUrl);

    results.push(...response.data.value);
    nextUrl = response.data['@odata.nextLink'];
  }

  return results;
}
