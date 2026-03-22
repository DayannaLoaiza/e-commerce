import type { Product } from '../types'

const BASE_URL = 'https://fakestoreapi.com'

/** Fetch generico con validacion de respuesta */
const fetchFromApi = async <T>(endpoint: string, signal?: AbortSignal): Promise<T> => {
  const response = await fetch(`${BASE_URL}${endpoint}`, { signal })

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`)
  }

  return response.json() as Promise<T>
}

export const fetchProducts = (signal?: AbortSignal): Promise<Product[]> =>
  fetchFromApi<Product[]>('/products', signal)

export const fetchProductById = (id: number, signal?: AbortSignal): Promise<Product> =>
  fetchFromApi<Product>(`/products/${id}`, signal)

export const fetchCategories = (signal?: AbortSignal): Promise<string[]> =>
  fetchFromApi<string[]>('/products/categories', signal)

export const fetchProductsByCategory = (category: string, signal?: AbortSignal): Promise<Product[]> =>
  fetchFromApi<Product[]>(`/products/category/${encodeURIComponent(category)}`, signal)
