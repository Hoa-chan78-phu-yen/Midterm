const Header = ({ search, onSearchChange, category, onCategoryChange, onAddClick }) => {
    return (
        <div className="header-actions">
            <div>
                <input 
                    type="text" 
                    placeholder="Tìm tên sản phẩm..." 
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
                <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
                    <option value="">Tất cả danh mục</option>
                    <option value="Phone">Phone</option>
                    <option value="Laptop">Laptop</option>
                </select>
            </div>
            <button className="btn btn-primary" onClick={onAddClick}>+ Thêm sản phẩm</button>
        </div>
    );
};

export default Header;