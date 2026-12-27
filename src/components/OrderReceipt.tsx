import React from 'react';
import type { CartItem } from '../types/grocery';

interface OrderReceiptProps {
  items: CartItem[];
  slotDetails: string;
}

export const OrderReceipt: React.FC<OrderReceiptProps> = ({ items, slotDetails }) => {
  const totalAmount = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div style={{ marginTop: '16px', padding: '16px', border: '2px solid #2e7d32', borderRadius: '8px', background: '#f1f8e9' }}>
      <h3 style={{ color: '#2e7d32', marginTop: 0 }}>Order Confirmed!</h3>
      <p><strong>Scheduled Delivery:</strong> {slotDetails}</p>
      <ul>
        {items.map(({ product, quantity }) => (
          <li key={product.id}>
            {product.name} × {quantity} = ₹{product.price * quantity}
          </li>
        ))}
      </ul>
      <p><strong>Total Paid:</strong> ₹{totalAmount}</p>
    </div>
  );
};