const products = [
  { id: 1, name: "Chuột", price: 150000, stock: 3 },
  { id: 2, name: "Bàn phím", price: 350000, stock: 7 }
];

function findProductById(id) {
  return products.find(product => product.id === id);
}

function listProducts() {
  return products;
}

// Phần 6 - Bài 1: Tính tổng giá sản phẩm.
function totalPrice(products) {
  let total = 0;
  for (const product of products) {
    total = total + product.price;
  }
  return total;
}

// Phần 6 - Bài 5: Thống kê kho hàng.
function countStock(products) {
  let totalStock = 0;
  for (const product of products) {
    totalStock = totalStock + product.stock;
  }
  return { productCount: products.length, totalStock: totalStock };
}

module.exports = { findProductById, listProducts, totalPrice, countStock };
