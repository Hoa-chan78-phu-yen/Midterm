const productService = require('../services/productService');

const getProducts = (req, res) => {
    try {
        const products = productService.getAllProducts(req.query);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
};

const getProductById = (req, res) => {
    const product = productService.getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json(product);
};

const createProduct = (req, res) => {
    const { name, category, price, image, stock } = req.body;

    // Validate
    if (!name || !category || price === undefined || !image || stock === undefined) {
        return res.status(400).json({ message: "Thiếu trường dữ liệu" });
    }
    if (price <= 0 || stock < 0) {
        return res.status(400).json({ message: "Price phải > 0 và Stock phải >= 0" });
    }

    const newProduct = productService.createProduct(req.body);
    res.status(201).json(newProduct);
};

const updateProduct = (req, res) => {
    const updatedProduct = productService.updateProduct(req.params.id, req.body);
    if (!updatedProduct) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json(updatedProduct);
};

const deleteProduct = (req, res) => {
    const isDeleted = productService.deleteProduct(req.params.id);
    if (!isDeleted) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json({ message: "Đã xóa thành công" });
};

module.exports = {
    getProducts, getProductById, createProduct, updateProduct, deleteProduct
};