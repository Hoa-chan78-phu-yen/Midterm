const ProductModel = require('../models/Product');

const getAllProducts = (query) => {
    let products = ProductModel.readData();
    const { category, search } = query;

    if (category) {
        products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
        products = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    return products;
};

const getProductById = (id) => {
    const products = ProductModel.readData();
    return products.find(p => p.id === parseInt(id));
};

const createProduct = (data) => {
    const products = ProductModel.readData();
    const newProduct = {
        id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name: data.name,
        category: data.category,
        price: Number(data.price),
        image: data.image,
        stock: Number(data.stock)
    };
    products.push(newProduct);
    ProductModel.writeData(products);
    return newProduct;
};

const updateProduct = (id, data) => {
    const products = ProductModel.readData();
    const index = products.findIndex(p => p.id === parseInt(id));

    if (index === -1) return null;

    products[index] = { ...products[index], ...data, id: products[index].id };
    ProductModel.writeData(products);
    return products[index];
};

const deleteProduct = (id) => {
    let products = ProductModel.readData();
    const filtered = products.filter(p => p.id !== parseInt(id));

    if (products.length === filtered.length) return false; // Không tìm thấy

    ProductModel.writeData(filtered);
    return true; // Xóa thành công
};

module.exports = {
    getAllProducts, getProductById, createProduct, updateProduct, deleteProduct
};