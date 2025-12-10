import React from 'react'

export default function ProductList({ products = [], onEdit, onDelete }) {
  if (!products || products.length === 0) return <p>No products to display.</p>

  return (
    <div className="product-list">
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
        {products.map((p) => (
          <div className="col" key={p.id}>
            <div className="card h-100 shadow-sm">
              <img src={p.image} className="card-img-top p-3" alt={p.title} style={{height: 200,width: 200, objectFit:'contain', background:'#fff'}} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title" style={{fontSize:14}}>{p.title}</h5>
                <p className="card-text text-muted mb-2" style={{fontSize:13}}>{p.category}</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <strong className="text-primary">${p.price}</strong>
                  <div>
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(p)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => onDelete(p.id)}>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
