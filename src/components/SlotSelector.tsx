import React, { useState } from 'react';
import type { DeliverySlot } from '../types/grocery';

interface SlotSelectorProps {
  slots: DeliverySlot[];
  selectedSlotId: string;
  onSelectSlot: (slotId: string) => void;
}

export const SlotSelector: React.FC<SlotSelectorProps> = ({ slots, selectedSlotId, onSelectSlot }) => {
  const [selectedDate, setSelectedDate] = useState<string>('Tomorrow');

  const filteredSlots = slots.filter((slot) => slot.date === selectedDate);

  return (
    <div style={{ padding: '16px', border: '1px solid #ddd', borderRadius: '8px', background: '#fff' }}>
      <h3>Choose Delivery Slot</h3>
      <label style={{ display: 'block', marginBottom: '12px' }}>
        Delivery Day:{' '}
        <select value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}>
          <option value="Today">Today</option>
          <option value="Tomorrow">Tomorrow</option>
        </select>
      </label>

      <div style={{ display: 'grid', gap: '8px' }}>
        {filteredSlots.map((slot) => (
          <label
            key={slot.id}
            style={{
              padding: '10px',
              border: selectedSlotId === slot.id ? '2px solid #2e7d32' : '1px solid #ccc',
              borderRadius: '6px',
              opacity: slot.available ? 1 : 0.5,
            }}
          >
            <input
              type="radio"
              name="deliverySlot"
              value={slot.id}
              disabled={!slot.available}
              checked={selectedSlotId === slot.id}
              onChange={(e) => onSelectSlot(e.target.value)}
            />{' '}
            {slot.timeWindow} {!slot.available && '(Full)'}
          </label>
        ))}
      </div>
    </div>
  );
};
