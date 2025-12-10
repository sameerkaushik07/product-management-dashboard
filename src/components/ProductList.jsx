import React from 'react'

export default function ProductList({ products = [], onEdit, onDelete }) {
  if (!products || products.length === 0) {
    return <p style={{textAlign: 'center', padding: '40px 20px', color: '#6b7280'}}>No products to display.</p>
  }

  return (
    <div className="product-list">
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-3">
        {products.map((p) => (
          <div className="col" key={p.id} style={{minWidth: 0}}>
            <div className="card h-100 shadow-sm" style={{transition: 'transform 0.2s ease, box-shadow 0.2s ease', cursor: 'pointer'}} onMouseEnter={(e) => {e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)'}} onMouseLeave={(e) => {e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}}>
              <div style={{height: 'clamp(150px, 30vw, 250px)', padding: '12px', backgroundColor: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
                <img src={p.image} alt={p.title} style={{maxHeight: '100%', maxWidth: '100%', objectFit: 'contain'}} />
              </div>
              <div className="card-body d-flex flex-column" style={{padding: 'clamp(8px, 2vw, 12px)'}}>
                <h5 className="card-title" style={{fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.4, marginBottom: '8px', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', display: '-webkit-box'}}>{p.title}</h5>
                <p className="card-text text-muted mb-2" style={{fontSize: 'clamp(12px, 1.5vw, 14px)', marginBottom: '8px'}}>{p.category}</p>
                <div style={{marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px'}}>
                  <strong style={{color: '#2563eb', fontSize: 'clamp(16px, 2vw, 18px)'}}>$ {Number(p.price).toFixed(2)}</strong>
                  <div style={{display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end'}}>
                    <button className="btn btn-sm btn-outline-primary" style={{minWidth: '60px', minHeight: '36px', padding: '4px 8px', fontSize: 'clamp(12px, 1.5vw, 14px)'}} onClick={() => onEdit(p)}>Edit</button>
                    <button className="btn btn-sm btn-danger" style={{minWidth: '60px', minHeight: '36px', padding: '4px 8px', fontSize: 'clamp(12px, 1.5vw, 14px)'}} onClick={() => onDelete(p)}>Delete</button>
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
