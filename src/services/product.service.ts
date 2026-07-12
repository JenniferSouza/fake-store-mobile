import { api } from './api';
import { Product } from '../types/product';

export const productService = {
  async getProducts(): Promise<Product[]> {
    const response = await api.get<Product[]>('/products');

    return response.data;
  },

  async getProductById(id: number): Promise<Product> {
    const response = await api.get<Product>(
      `/products/${id}`
    );

    return response.data;
  },

  async getCategories(): Promise<string[]> {
    const response = await api.get<string[]>(
      '/products/categories'
    );

    return response.data;
  },

  async getProductsByCategory(
    category: string
  ): Promise<Product[]> {
    const encodedCategory = encodeURIComponent(category);

    const response = await api.get<Product[]>(
      `/products/category/${encodedCategory}`
    );

    return response.data;
  },
};