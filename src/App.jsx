import React, { useEffect, useState } from 'react'
import { getProducts, addProduct, updateProduct, deleteProduct, getCategories } from './api'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import Modal from './components/Modal'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await getProducts()
      // Normalize IDs to ensure consistency
      const normalizedProducts = res.data.map(p => ({
        ...p,
        id: Number(p.id) || p.id
      }))
      setProducts(normalizedProducts)
    } catch (err) {
      setError('Failed to fetch products')
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const res = await getCategories()
      setCategories(res.data)
    } catch (err) {
      // ignore categories failure
    }
  }

  const handleAdd = async (product) => {
    try {
      const res = await addProduct(product)
      
      // Always generate a unique ID for new products to avoid API ID conflicts
      const uniqueId = `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      const newProduct = {
        ...res.data,
        id: uniqueId,
        apiId: res.data.id  // Store the API ID separately
      }
      console.log('New product created with unique ID:', newProduct.id, 'API ID:', newProduct.apiId)
      setProducts((p) => [newProduct, ...p])
      setModalOpen(false)
    } catch (err) {
      alert('Failed to add product')
    }
  }

  const handleUpdate = async (product, updated) => {
    try {
      // Use API ID if available, otherwise use regular ID (for fetched products)
      const apiId = product.apiId || product.id
      const localId = product.id
      
      const res = await updateProduct(apiId, updated)
      setProducts((prevProducts) => {
        const newProducts = prevProducts.map((it) => {
          if (it.id === localId) {
            return { 
              ...res.data, 
              id: localId,
              apiId: apiId
            }
          }
          return it
        })
        return newProducts
      })
      setEditing(null)
      setEditingId(null)
      setModalOpen(false)
    } catch (err) {
      alert('Failed to update product')
    }
  }

  const handleDelete = async (product) => {
    if (!window.confirm('Delete this product?')) return
    try {
      // Use API ID if available, otherwise use regular ID (for fetched products)
      const apiId = product.apiId || product.id
      const localId = product.id
      
      await deleteProduct(apiId)
      setProducts((p) => p.filter((it) => it.id !== localId))
    } catch (err) {
      alert('Failed to delete product')
    }
  }

  const openEdit = (p) => {
    setEditing(p)
    setEditingId(p.id)
    // open modal on next tick to avoid event ordering issues
    setTimeout(() => setModalOpen(true), 0)
  }

  const filtered = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category ? p.category === category : true
    return matchesSearch && matchesCategory
  })

  return (
    <div className="container py-10">
      <header>
        <h1>Product Management Dashboard</h1>
      </header>

      <section className="controls d-flex justify-content-between align-items-center mb-3">
        
        <div className="right d-flex  align-items-center gap-2">
          <div className="search-row">
            <input
              placeholder="Search by title..."
              value={search}
              onChange={(e) => { setSearch(e.target.value) }}
            />
            </div>
             <div className="search-row">
            <select value={category} onChange={(e) => { setCategory(e.target.value) }}>
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
           
          </div>
          <div className="left">
          <button className="add-btn" onClick={() => { setEditing(null); setModalOpen(true) }}>+ Add Product</button>
        </div>
        </div>
      </section>

      <main>
        {loading && <p>Loading products...</p>}
        {error && <p className="error">{error}</p>}

        <ProductList products={filtered} onEdit={openEdit} onDelete={handleDelete} />

        {modalOpen && (
          <Modal title={editing ? 'Edit Product' : 'Add Product'} onClose={() => { setModalOpen(false); setEditingId(null); setEditing(null); }}>
            <ProductForm
              key={editingId || 'new'}
              initialData={editing}
              onCancel={() => { setModalOpen(false); setEditingId(null); setEditing(null); }}
              onSubmit={(data) => (editing ? handleUpdate(editing, data) : handleAdd(data))}
            />
          </Modal>
        )}
      </main>
    </div>
  )
}
