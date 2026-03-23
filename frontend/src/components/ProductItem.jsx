const ProductItem = ({ product, onView, onEdit, onDelete }) => {
    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">Giá: ${product.price}</p>
            <p>Kho: {product.stock} | Loại: {product.category}</p>
            <div className="card-actions">
                <button className="btn btn-secondary" onClick={() => onView(product.id)}>Chi tiết</button>
                <button className="btn btn-warning" onClick={() => onEdit(product)}>Sửa</button>
                <button className="btn btn-danger" onClick={() => onDelete(product.id)}>Xóa</button>
            </div>
        </div>
    );
};

export default ProductItem;