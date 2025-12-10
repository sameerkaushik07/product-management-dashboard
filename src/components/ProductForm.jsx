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
      setPrice(initialData.price || '')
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
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input placeholder="Price" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
      <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
      <input placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} />
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <div className="form-actions">
        <button type="submit">{initialData ? 'Update' : 'Add'}</button>
        {initialData && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
