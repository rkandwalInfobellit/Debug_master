function ProductCard({ product, index }) {
    const formattedPrice = product.id % 2 === 0
        ? `$${product.price.toFixed(2)}`
        : product.price.toFixed(2)

    const stockStatus = product.stock > 0 ? 'In Stock' : 'Out of Stock'

    const ratingStars = Math.round(product.rating)

    return (
        <div
            className="card product-card"
            style={{ animationDelay: `${index * 60}ms` }}
        >
            <div className="product-thumb-wrap">
                <img
                    className="product-thumb"
                    src={product.thumbnail}
                    alt={product.title}
                    loading="lazy"
                />
                <span className="product-category">{product.category}</span>
            </div>

            <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-brand">{product.brand || 'Unknown Brand'}</p>
                <p style={{
                    fontSize: 'var(--font-size-xs)',
                    color: product.stock > 0 ? 'var(--color-accent)' : 'var(--color-error)',
                    fontWeight: 600
                }}>
                    {stockStatus} ({product.stock})
                </p>
            </div>

            <div className="product-footer">
                <div>
                    <span className="product-price">{formattedPrice}</span>
                    {product.discountPercentage > 10 && (
                        <span className="product-discount" style={{ marginLeft: '0.5rem' }}>
                            -{product.discountPercentage.toFixed(0)}%
                        </span>
                    )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <i
                            key={i}
                            className={i < ratingStars ? 'fas fa-star' : 'far fa-star'}
                            style={{
                                fontSize: 'var(--font-size-xs)',
                                color: i <= ratingStars ? 'var(--color-warning)' : '#E0E0E0'
                            }}
                        ></i>
                    ))}
                    <span style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--color-text-secondary)',
                        marginLeft: '4px'
                    }}>
                        {product.rating}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default ProductCard
