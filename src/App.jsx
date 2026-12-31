import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';
import { ProductCard } from './components/ProductCard';
import { SlotSelector } from './components/SlotSelector';
import { CartSummary } from './components/CartSummary';
import { OrderReceipt } from './components/OrderReceipt';
import { DeliveryBanner } from './components/DeliveryBanner';

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Fresh Tomatoes', category: 'Vegetables', price: 40, unit: '1 kg', inStock: true },
  { id: 2, name: 'Organic Milk', category: 'Dairy', price: 65, unit: '1 L', inStock: true },
  { id: 3, name: 'Whole Wheat Bread', category: 'Bakery', price: 45, unit: '400 g', inStock: true },
  { id: 4, name: 'Basmati Rice', category: 'Grains', price: 120, unit: '1 kg', inStock: false },
];

const DELIVERY_SLOTS = [
  { id: 's1', date: 'Today', timeWindow: '5:00 PM - 7:00 PM', available: false },
  { id: 's2', date: 'Today', timeWindow: '7:00 PM - 9:00 PM', available: true },
  { id: 's3', date: 'Tomorrow', timeWindow: '8:00 AM - 10:00 AM', available: true },
  { id: 's4', date: 'Tomorrow', timeWindow: '10:00 AM - 12:00 PM', available: true },
];

function ProductDetail({ products, onAddToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  if (!product) return <p>Product not found.</p>;
  return (
    <div style={{ padding: '20px' }}>
      <Link to="/">← Back to Store</Link>
      <h2>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: ₹{product.price} per {product.unit}</p>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedSlotId, setSelectedSlotId] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.product.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const filteredProducts = INITIAL_PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const selectedSlotObj = DELIVERY_SLOTS.find((s) => s.id === selectedSlotId);
  const slotLabel = selectedSlotObj ? `${selectedSlotObj.date} (${selectedSlotObj.timeWindow})` : '';

  return (
    <BrowserRouter>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid #ddd' }}>
          <Link to="/" style={{ fontWeight: 'bold', fontSize: '20px', textDecoration: 'none', color: '#2e7d32' }}>
            FreshSlot Grocery
          </Link>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link to="/">Catalog</Link>
            <Link to="/checkout">Cart & Slot ({cartCount})</Link>
          </div>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <div style={{ marginTop: '20px' }}>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <input
                    type="text"
                    placeholder="Search groceries..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: '8px', flex: 1 }}
                  />
                  <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: '8px' }}>
                    <option value="All">All Categories</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Bakery">Bakery</option>
                    <option value="Grains">Grains</option>
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              </div>
            }
          />
          <Route path="/product/:id" element={<ProductDetail products={INITIAL_PRODUCTS} onAddToCart={handleAddToCart} />} />
          <Route
            path="/checkout"
            element={
              <div style={{ marginTop: '20px', display: 'grid', gap: '20px' }}>
                <DeliveryBanner subtotal={cartSubtotal} />
                <CartSummary items={cart} onUpdateQty={handleUpdateQty} onRemoveItem={handleRemoveItem} />
                <SlotSelector slots={DELIVERY_SLOTS} selectedSlotId={selectedSlotId} onSelectSlot={setSelectedSlotId} />
                <button
                  disabled={cart.length === 0 || !selectedSlotId}
                  onClick={() => setOrderConfirmed(true)}
                  style={{ padding: '12px', background: '#2e7d32', color: '#fff', border: 'none', borderRadius: '6px' }}
                >
                  Confirm Scheduled Delivery
                </button>
                {orderConfirmed && <OrderReceipt items={cart} slotDetails={slotLabel} />}
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}