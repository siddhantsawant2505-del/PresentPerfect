import React from 'react';
import { formatPrice } from '@/lib/catalog';

interface OrderSummaryBreakdownProps {
  subtotal: number;
  courierShipping: number;
  grandTotal: number;
  className?: string;
}

export default function OrderSummaryBreakdown({
  subtotal,
  courierShipping,
  grandTotal,
  className = '',
}: OrderSummaryBreakdownProps) {
  return (
    <div className={`space-y-3 text-xs text-[#5D506F] pt-2 border-t border-[#F5F1FA] ${className}`}>
      <div className="flex justify-between items-center">
        <span>Treasures Subtotal</span>
        <span className="font-semibold text-[#1E142B] tabular-nums">{formatPrice(subtotal)}</span>
      </div>
      <div className="flex justify-between items-center">
        <span>Maison Silk Presentation</span>
        <span className="font-semibold text-[#257850]">Complimentary ($0.00)</span>
      </div>
      <div className="flex justify-between items-center">
        <span>Handwritten Wax-Sealed Note</span>
        <span className="font-semibold text-[#257850]">Complimentary ($0.00)</span>
      </div>
      <div className="flex justify-between items-center">
        <span>Expedited Climate Courier</span>
        <span className="font-semibold text-[#1E142B] tabular-nums">{formatPrice(courierShipping)}</span>
      </div>
      <div className="pt-3 border-t border-[#EBE4F2] flex justify-between items-center text-sm">
        <span className="font-bold text-[#1E142B]">Grand Total</span>
        <span className="text-2xl font-bold text-[#6E39C4] tabular-nums">
          {formatPrice(grandTotal)}
        </span>
      </div>
    </div>
  );
}
