import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'

function ProductList() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [sortByPrice, setSortByPrice] = useState(false)

    const fetchProducts = async () => {
        setLoading(true)
        setError(null)

        try {
            const response = await fetch('https://dummyjson.com/products?limit=30')
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`)
            }
            const data = await response.json()
            setProducts(data.products)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p className="loading-text">Loading products…</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="error-card">
                <i className="fas fa-exclamation-circle"></i>
                <h3>Failed to load products</h3>
                <p>{error}</p>
                <button className="refresh-btn" onClick={fetchProducts} style={{ marginTop: '1rem' }}>
                    <i className="fas fa-sync-alt"></i>
                    Retry
                </button>
            </div>
        )
    }

    const totalStock = products.reduce((sum, p) => sum + p.stock, 0)

    const displayProducts = sortByPrice
        ? [...products].sort((a, b) => String(a.price).localeCompare(String(b.price)))
        : products

    return (
        <section>
            <div className="section-header">
                <h2 className="section-title">
                    <i className="fas fa-box-open"></i>
                    Product Catalog
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span className="section-count">{products.length} products</span>
                    <span className="section-count" style={{ background: 'var(--color-accent)' }}>
                        {totalStock} in stock
                    </span>
                    <button
                        className={`refresh-btn ${sortByPrice ? 'active-sort' : ''}`}
                        onClick={() => setSortByPrice(!sortByPrice)}
                        style={sortByPrice ? { borderColor: 'var(--color-primary)', color: 'var(--color-primary)' } : {}}
                    >
                        <i className="fas fa-sort-amount-down"></i>
                        {sortByPrice ? 'Sorted by Price' : 'Sort by Price'}
                    </button>
                    <button className="refresh-btn" onClick={fetchProducts}>
                        <i className="fas fa-sync-alt"></i>
                        Refresh
                    </button>
                </div>
            </div>

            {displayProducts.length === 0 ? (
                <div className="empty-state">
                    <i className="fas fa-box-open"></i>
                    <p>No products available.</p>
                </div>
            ) : (
                <div className="card-grid">
                    {displayProducts.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>
            )}
        </section>
    )
}

export default ProductList

