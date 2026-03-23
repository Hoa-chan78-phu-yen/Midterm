const ProductDetail = ({ product, onBack }) => {
    if (!product) return null;

    return (
        <div className="modal">
            <h2>Chi tiết sản phẩm</h2>
            <img src={product.image} alt={product.name} style={{ width: '250px', borderRadius: '8px' }} />
            <h3>{product.name}</h3>
            <p><strong>Danh mục:</strong> {product.category}</p>
            <p><strong>Giá:</strong> ${product.price}</p>
            <p><strong>Tồn kho:</strong> {product.stock} sản phẩm</p>
            <br />
            <button className="btn btn-secondary" onClick={onBack}>Quay lại</button>
        </div>
    );
};

export default ProductDetail;