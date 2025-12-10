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
      setProducts(res.data)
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
      setProducts((p) => [res.data, ...p])
      setModalOpen(false)
    } catch (err) {
      alert('Failed to add product')
    }
  }

  const handleUpdate = async (id, updated) => {
    try {
      const res = await updateProduct(id, updated)
      setProducts((p) => p.map((it) => (it.id === id ? res.data : it)))
      setEditing(null)
      setModalOpen(false)
    } catch (err) {
      alert('Failed to update product')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await deleteProduct(id)
      setProducts((p) => p.filter((it) => it.id !== id))
    } catch (err) {
      alert('Failed to delete product')
    }
  }

  const filtered = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category ? p.category === category : true
    return matchesSearch && matchesCategory
  })

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const [perPage, setPerPage] = useState(8)
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const current = Math.min(currentPage, totalPages)
  const start = (current - 1) * perPage
  const paginated = filtered.slice(start, start + perPage)

  return (
    <div className="container">
      <header>
        <h1>Product Management Dashboard</h1>
      </header>

      <section className="controls">
        <div className="left">
          <button className="add-btn" onClick={() => { setEditing(null); setModalOpen(true) }}>+ Add Product</button>
        </div>
        <div className="right">
          <div className="search-row">
            <input
              placeholder="Search by title..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
            />
            <select value={category} onChange={(e) => { setCategory(e.target.value); setCurrentPage(1) }}>
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {/* <select value={perPage} onChange={(e) => { setPerPage(Number(e.target.value)); setCurrentPage(1) }}>
              <option value={4}>4 / page</option>
              <option value={8}>8 / page</option>
              <option value={12}>12 / page</option>
            </select> */}
            {/* <button onClick={() => { setSearch(''); setCategory(''); setCurrentPage(1) }}>Reset</button> */}
          </div>
        </div>
      </section>

      <main>
        {loading && <p>Loading products...</p>}
        {error && <p className="error">{error}</p>}
        <ProductList products={paginated} onEdit={(p) => { console.log('Edit requested', p && p.id); setEditing(p); setTimeout(() => setModalOpen(true), 0) }} onDelete={handleDelete} />

        <div className="pagination">
          <button onClick={() => setCurrentPage((n) => Math.max(1, n - 1))} disabled={current === 1}>Prev</button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} className={current === i + 1 ? 'active' : ''} onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
          ))}
          <button onClick={() => setCurrentPage((n) => Math.min(totalPages, n + 1))} disabled={current === totalPages}>Next</button>
        </div>

        {modalOpen && (
          <Modal title={editing ? 'Edit Product' : 'Add Product'} onClose={() => setModalOpen(false)}>
            <ProductForm
              key={editing ? editing.id : 'new'}
              initialData={editing}
              onCancel={() => setModalOpen(false)}
              onSubmit={(data) => (editing ? handleUpdate(editing.id, data) : handleAdd(data))}
            />
          </Modal>
        )}
      </main>
    </div>
  )
}
