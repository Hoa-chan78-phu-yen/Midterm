import { useState, useEffect } from 'react';
import { productApi } from './api/productApi';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import ProductDetail from './components/ProductDetail';
import './App.css';

function App() {
    // --- STATE MANAGEMENT ---
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    // View State: 'list' | 'form' | 'detail'
    const [currentView, setCurrentView] = useState('list');
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Filter & Search State
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');

    // --- API CALLS ---
    const loadProducts = async () => {
        setLoading(true);
        setError('');
        try {
            // Truyền search và category xuống API (Bonus)
            const res = await productApi.getAll({ search, category: categoryFilter });
            setProducts(res.data);
        } catch (err) {
            setError('Lỗi kết nối đến máy chủ.');
        }
        setLoading(false);
    };

    // Gọi lại API mỗi khi search hoặc filter thay đổi
    useEffect(() => {
        loadProducts();
    }, [search, categoryFilter]);

    // --- HANDLERS ---
    const handleSaveProduct = async (productData) => {
        try {
            if (productData.id) {
                await productApi.update(productData.id, productData);
            } else {
                await productApi.create(productData);
            }
            setCurrentView('list');
            loadProducts(); // Refresh data
        } catch (err) {
            setError(err.response?.data?.message || 'Có lỗi xảy ra khi lưu.');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
            try {
                await productApi.delete(id);
                loadProducts();
            } catch (err) {
                setError('Lỗi khi xóa sản phẩm.');
            }
        }
    };

    const handleViewDetail = async (id) => {
        setLoading(true);
        try {
            const res = await productApi.getById(id);
            setSelectedProduct(res.data);
            setCurrentView('detail');
        } catch (err) {
            setError('Không thể tải chi tiết sản phẩm.');
        }
        setLoading(false);
    };

    const openForm = (product = null) => {
        setSelectedProduct(product);
        setCurrentView('form');
    };

    return (
        <div className="container">
            <h1>Quản Lý Cửa Hàng</h1>
            
            {/* Error & Loading States */}
            {error && <div className="error">{error}</div>}
            {loading && <div>Đang tải dữ liệu...</div>}

            {/* View: Danh sách */}
            {currentView === 'list' && (
                <>
                    <Header 
                        search={search} 
                        onSearchChange={setSearch}
                        category={categoryFilter}
                        onCategoryChange={setCategoryFilter}
                        onAddClick={() => openForm()}
                    />
                    {!loading && (
                        <ProductList 
                            products={products} 
                            onView={handleViewDetail}
                            onEdit={openForm}
                            onDelete={handleDelete}
                        />
                    )}
                </>
            )}

            {/* View: Form Thêm/Sửa */}
            {currentView === 'form' && (
                <ProductForm 
                    initialData={selectedProduct} 
                    onSubmit={handleSaveProduct} 
                    onCancel={() => setCurrentView('list')} 
                />
            )}

            {/* View: Chi tiết sản phẩm */}
            {currentView === 'detail' && (
                <ProductDetail 
                    product={selectedProduct} 
                    onBack={() => setCurrentView('list')} 
                />
            )}
        </div>
    );
}

export default App;