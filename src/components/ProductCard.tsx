import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types/grocery';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', background: '#fff' }}>
      <span style={{ fontSize: '12px', color: '#2e7d32', fontWeight: 'bold' }}>{product.category}</span>
      <h3 style={{ margin: '8px 0' }}>
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: '#222' }}>
          {product.name}
        </Link>
      </h3>
      <p style={{ color: '#555' }}>₹{product.price} / {product.unit}</p>
      <button
        onClick={() => onAddToCart(product)}
        disabled={!product.inStock}
        style={{
          padding: '8px 14px',
          background: product.inStock ? '#2e7d32' : '#ccc',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: product.inStock ? 'pointer' : 'not-allowed',
        }}
      >
        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  );
};
