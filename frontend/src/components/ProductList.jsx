import ProductItem from './ProductItem';

const ProductList = ({ products, onView, onEdit, onDelete }) => {
    if (products.length === 0) return <p>Không tìm thấy sản phẩm nào.</p>;

    return (
        <div className="product-grid">
            {products.map(product => (
                <ProductItem 
                    key={product.id} 
                    product={product} 
                    onView={onView} 
                    onEdit={onEdit} 
                    onDelete={onDelete} 
                />
            ))}
        </div>
    );
};

export default ProductList;