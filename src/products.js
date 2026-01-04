
const products = Array.from({ length: 15 }).map((_, i) => ({
  id: i + 1,
  title: `Product ${i + 1}`,
  price: (i + 1) * 100,
  category: i % 2 === 0 ? "electronics" : "fashion",
  stock: i % 4 === 0 ? 0 : 5
}));

export default products;
