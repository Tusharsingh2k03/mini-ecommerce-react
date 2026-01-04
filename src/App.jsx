
import { useMemo, useState } from "react";
import productsData from "./products";

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  const categories = ["all", ...new Set(productsData.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    let data = [...productsData];
    if (search) {
      data = data.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (category !== "all") {
      data = data.filter(p => p.category === category);
    }
    if (sort === "asc") data.sort((a, b) => a.price - b.price);
    if (sort === "desc") data.sort((a, b) => b.price - a.price);
    return data;
  }, [search, category, sort]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        if (existing.qty < product.stock) {
          return prev.map(p =>
            p.id === product.id ? { ...p, qty: p.qty + 1 } : p
          );
        }
        return prev;
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    setCart(prev =>
      prev.map(p =>
        p.id === id ? { ...p, qty } : p
      ).filter(p => p.qty > 0)
    );
  };

  const totalItems = cart.reduce((a, c) => a + c.qty, 0);
  const totalPrice = cart.reduce((a, c) => a + c.qty * c.price, 0);

  return (
    <div className="container">
      <h1>Mini E-Commerce</h1>

      <div className="filters">
        <input
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="">Sort by price</option>
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
        <button onClick={() => { setSearch(""); setCategory("all"); setSort(""); }}>
          Clear
        </button>
      </div>

      <div className="grid">
        {filteredProducts.length === 0 && <p>No products found</p>}
        {filteredProducts.map(p => (
          <div className="card" key={p.id}>
            <h3>{p.title}</h3>
            <p>₹{p.price}</p>
            <p>{p.category}</p>
            <p>{p.stock > 0 ? "In stock" : "Out of stock"}</p>
            <button disabled={p.stock === 0} onClick={() => addToCart(p)}>
              Add to cart
            </button>
          </div>
        ))}
      </div>

      <h2>Cart</h2>
      {cart.length === 0 && <p>Empty cart</p>}
      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span>
          <input
            type="number"
            min="0"
            max={item.stock}
            value={item.qty}
            onChange={e => updateQty(item.id, Number(e.target.value))}
          />
          <span>₹{item.price * item.qty}</span>
        </div>
      ))}

      <h3>Total Items: {totalItems}</h3>
      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
}
