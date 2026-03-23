import { useState, useEffect } from 'react';

const ProductForm = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({ 
        name: '', category: '', price: '', image: '', stock: '' 
    });

    // Nếu có initialData (tức là đang Edit), thì điền data vào form
    useEffect(() => {
        if (initialData) setFormData(initialData);
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData); // Đẩy dữ liệu lên App.jsx xử lý
    };

    return (
        <div className="modal">
            <h2>{initialData ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Tên sản phẩm:</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Danh mục (VD: Phone, Laptop):</label>
                    <input type="text" name="category" value={formData.category} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Giá ($):</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} required min="1" />
                </div>
                <div className="form-group">
                    <label>Link ảnh:</label>
                    <input type="text" name="image" value={formData.image} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Tồn kho:</label>
                    <input type="number" name="stock" value={formData.stock} onChange={handleChange} required min="0" />
                </div>
                <button type="submit" className="btn btn-primary">Lưu</button> &nbsp;
                <button type="button" className="btn btn-secondary" onClick={onCancel}>Hủy</button>
            </form>
        </div>
    );
};

export default ProductForm;