import React from 'react';

interface DeliveryBannerProps {
  subtotal: number;
}

export const DeliveryBanner: React.FC<DeliveryBannerProps> = ({ subtotal }) => {
  const freeDeliveryLimit = 200;
  const remaining = Math.max(0, freeDeliveryLimit - subtotal);

  return (
    <div
      style={{
        padding: '12px 16px',
        marginBottom: '16px',
        borderRadius: '8px',
        background: remaining === 0 ? '#e8f5e9' : '#fff8e1',
        border: remaining === 0 ? '1px solid #2e7d32' : '1px solid #ffb300',
        color: '#333',
      }}
    >
      {remaining === 0 ? (
        <strong>You unlocked FREE scheduled delivery!</strong>
      ) : (
        <span>
          Add <strong>₹{remaining}</strong> more to unlock <strong>FREE scheduled delivery</strong>.
        </span>
      )}
    </div>
  );
};