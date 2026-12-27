import React from 'react';
import type { CartItem } from '../types/grocery';

interface CartSummaryProps {
  items: CartItem[];
  onUpdateQty: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
}

export const CartSummary: React.FC<CartSummaryProps> = ({ items, onUpdateQty, onRemoveItem }) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  if (items.length === 0) {
    return <p>Your grocery cart is empty.</p>;
  }

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', background: '#fff' }}>
      <h3>Your Cart ({totalItems} items)</h3>
      {items.map(({ product, quantity }) => (
        <div key={product.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>{product.name} (₹{product.price} × {quantity})</span>
          <div>
            <button onClick={() => onUpdateQty(product.id, -1)}>-</button>
            <span style={{ margin: '0 8px' }}>{quantity}</span>
            <button onClick={() => onUpdateQty(product.id, 1)}>+</button>
            <button onClick={() => onRemoveItem(product.id)} style={{ marginLeft: '8px', color: 'red' }}>
              Remove
            </button>
          </div>
        </div>
      ))}
      <hr />
      <h4>Total Payable: ₹{totalAmount}</h4>
    </div>
  );
};
