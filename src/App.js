import React, { useEffect, useMemo, useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Filters from "./components/Filters";
import "./App.css";


export default function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem("cart")) || {}
  );

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        const withStock = data.slice(0, 20).map(p => ({
          ...p,
          stock: Math.floor(Math.random() * 5) + 1
        }));
        setProducts(withStock);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const categories = useMemo(
    () => ["all", ...new Set(products.map(p => p.category))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (search) {
      list = list.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      list = list.filter(p => p.category === category);
    }

    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);

    return list;
  }, [products, search, category, sort]);

  const addToCart = product => {
    setCart(prev => {
      const qty = prev[product.id]?.qty || 0;
      if (qty >= product.stock) return prev;
      return {
        ...prev,
        [product.id]: { ...product, qty: qty + 1 }
      };
    });
  };

  const handleBuy = () => {
  setProducts(prevProducts =>
    prevProducts.map(product => {
      const cartItem = cart[product.id];
      if (!cartItem) return product;

      return {
        ...product,
        stock: product.stock - cartItem.qty
      };
    })
  );

  setCart({});
};

  const updateQty = (id, delta) => {
    setCart(prev => {
      const item = prev[id];
      const newQty = item.qty + delta;

      if (newQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }

      if (newQty > item.stock) return prev;

      return { ...prev, [id]: { ...item, qty: newQty } };
    });
  };

  return (
    <div className="container">
      <h1>Mini E-Commerce</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        categories={categories}
      />

      <ProductList products={filteredProducts} addToCart={addToCart} />

      <Cart cart={cart} updateQty={updateQty} onBuy={handleBuy} />
    </div>
  );
}
