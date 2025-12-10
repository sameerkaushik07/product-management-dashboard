import React, { useState, useEffect } from 'react'

export default function ProductForm({ initialData = null, onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [image, setImage] = useState('')

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '')
      setPrice(initialData.price?.toString() || '')
      setDescription(initialData.description || '')
      setCategory(initialData.category || '')
      setImage(initialData.image || '')
    } else {
      setTitle('')
      setPrice('')
      setDescription('')
      setCategory('')
      setImage('')
    }
  }, [initialData])

  const submit = (e) => {
    e.preventDefault()
    const payload = {
      title,
      price: Number(price) || 0,
      description,
      image: image || 'https://via.placeholder.com/150',
      category: category || 'misc'
    }
    onSubmit(payload)
    if (!initialData) {
      setTitle('')
      setPrice('')
      setDescription('')
      setCategory('')
      setImage('')
    }
  }

  return (
    <form className="product-form" onSubmit={submit}>
      <h2>{initialData ? 'Edit Product' : 'Add New Product'}</h2>
      <label htmlFor="title" style={{display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px'}}>Title</label>
      <input id="title" placeholder="Enter product title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      
      <label htmlFor="price" style={{display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px'}}>Price</label>
      <input id="price" placeholder="0.00" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
      
      <label htmlFor="category" style={{display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px'}}>Category</label>
      <input id="category" placeholder="e.g., electronics" value={category} onChange={(e) => setCategory(e.target.value)} />
      
      <label htmlFor="image" style={{display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px'}}>Image URL</label>
      <input id="image" placeholder="https://example.com/image.jpg" value={image} onChange={(e) => setImage(e.target.value)} />
      
      <label htmlFor="description" style={{display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px'}}>Description</label>
      <textarea id="description" placeholder="Enter product description" value={description} onChange={(e) => setDescription(e.target.value)} />
      
      <div className="form-actions">
        <button type="submit">{initialData ? 'Update' : 'Add'}</button>
        {initialData && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
