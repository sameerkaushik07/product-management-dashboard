import axios from 'axios'

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  headers: { 'Content-Type': 'application/json' }
})

export const getProducts = () => api.get('/products')
export const getCategories = () => api.get('/products/categories')
export const addProduct = (product) => api.post('/products', product)
export const updateProduct = (id, product) => api.put(`/products/${id}`, product)
export const deleteProduct = (id) => api.delete(`/products/${id}`)
export const getProductsByCategory = (category) => api.get(`/products/category/${encodeURIComponent(category)}`)

export default api
