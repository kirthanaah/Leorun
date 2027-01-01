import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, Receipt, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, PROMO_CODES, STANDARD_SHIPPING_FEE } from '../data/products';
import { CartItem, OrderRecord, PaymentMethod } from '../types';
import { BootArtwork } from './BootArtwork';
import { JerseyArtwork } from './JerseyArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  orders: OrderRecord[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

type DrawerView = 'bag' | 'checkout' | 'confirmation' | 'orders';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  orders,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}) => {
  const [view, setView] = useState<DrawerView>('bag');
  const [promoInput, setPromoInput] = useState('');
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && view === 'confirmation' && items.length > 0) {
      setView('bag');
    }
  }, [isOpen, items.length, view]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountRate = promoCode ? PROMO_CODES[promoCode] ?? 0 : 0;
  const discount = Math.round(subtotal * discountRate * 100) / 100;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping = subtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = Math.round((discountedSubtotal + shipping) * 100) / 100;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const shippingProgress = Math.min(100, Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = promoInput.trim().toUpperCase();
    if (!normalized) return;
    if (PROMO_CODES[normalized]) {
      setPromoCode(normalized);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try LEORUN10 for 10% off.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      setFormError('Please fill in all shipping fields.');
      return;
    }
    setFormError('');

    const orderNumber = `LR-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: OrderRecord = {
      id: orderNumber,
      createdAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      customerName: customerName.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
      items: [...items],
      subtotal,
      discount,
      shipping,
      total,
      promoApplied: promoCode ?? undefined,
    };

    onPlaceOrder(newOrder);
    setLatestOrder(newOrder);
    setPromoCode(null);
    setCustomerName('');
    setEmail('');
    setAddress('');
    setCity('');
    setPostalCode('');
    setView('confirmation');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F1D17]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#D6DCD7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer header */}
        <div className="px-6 py-4 border-b border-[#D6DCD7] bg-[#0F241B] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {view !== 'bag' && view !== 'confirmation' && (
              <button
                type="button"
                onClick={() => setView('bag')}
                aria-label="Back to bag"
                className="p-1 -ml-1 text-[#C8D6CE] hover:text-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-serif text-2xl font-semibold text-white">
              {view === 'bag' && 'Shopping Bag'}
              {view === 'checkout' && 'Checkout'}
              {view === 'confirmation' && 'Order Confirmed'}
              {view === 'orders' && 'Order History'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {orders.length > 0 && view === 'bag' && (
              <button
                type="button"
                onClick={() => setView('orders')}
                className="text-xs font-medium text-[#C6A253] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Orders ({orders.length})
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bag"
              className="p-2 -mr-2 text-[#C8D6CE] hover:text-white rounded-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {view === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-8 h-8 text-[#8C9B94] mb-3" />
                  <p className="font-serif text-2xl text-[#0F1D17]">Your bag is empty</p>
                  <p className="mt-1.5 text-sm text-[#4E5D56] max-w-[26ch]">
                    Explore Argentina, Barcelona, and Inter Miami kits or configure a custom shirt.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 px-5 py-2.5 text-xs font-medium bg-[#14533C] text-white rounded-md hover:bg-[#0E3D2C] transition-colors cursor-pointer"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Free shipping indicator */}
                  <div className="pb-4 border-b border-[#EAECE9]">
                    <p className="text-xs text-[#4E5D56] tabular-nums">
                      {remainingForFreeShipping === 0
                        ? 'Your order qualifies for complimentary shipping.'
                        : `Add $${remainingForFreeShipping.toFixed(2)} more for free shipping.`}
                    </p>
                    <div className="mt-2 h-1.5 w-full bg-[#E5EBE7] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#14533C] transition-all duration-300"
                        style={{ width: `${shippingProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Line items */}
                  <ul className="divide-y divide-[#EAECE9]">
                    {items.map((item) => (
                      <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                        <div className="w-20 h-16 rounded-md bg-[#EAECE9] overflow-hidden shrink-0 border border-[#DFE4E0]">
                          {item.image && !item.customPrint ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          ) : item.category === 'boots' && item.bootVisual ? (
                            <BootArtwork boot={item.bootVisual} label={item.name} />
                          ) : (
                            <JerseyArtwork
                              club={item.club}
                              edition={item.edition ?? 'home'}
                              view={item.customPrint ? 'back' : 'front'}
                              customVisual={item.kitVisual}
                              printName={item.customPrint?.name}
                              printNumber={item.customPrint?.number}
                            />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs text-[#4E5D56]">
                                {item.clubLabel} <span aria-hidden="true">·</span> {item.size}
                              </p>
                              <h3 className="text-sm font-medium text-[#0F1D17] truncate">{item.name}</h3>
                              {item.customPrint && (
                                <p className="text-xs text-[#4E5D56] mt-0.5 tabular-nums">
                                  Print: {item.customPrint.name || '—'}{' '}
                                  {item.customPrint.number ? `#${item.customPrint.number}` : ''}
                                </p>
                              )}
                            </div>
                            <span className="text-sm font-semibold text-[#14533C] tabular-nums shrink-0">
                              ${item.price * item.quantity}
                            </span>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#D6DCD7] rounded-sm">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                aria-label={`Decrease quantity for ${item.name}`}
                                className="p-1.5 text-[#4E5D56] hover:text-[#0F1D17] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                aria-label={`Increase quantity for ${item.name}`}
                                className="p-1.5 text-[#4E5D56] hover:text-[#0F1D17] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-xs text-[#4E5D56] hover:text-[#0F1D17] inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Promo code */}
                  <form onSubmit={applyPromo} className="pt-4 border-t border-[#EAECE9]">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (LEORUN10)"
                        aria-label="Promo code"
                        className="flex-1 px-3 py-2 text-xs bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] uppercase placeholder:normal-case placeholder:text-[#7A8881] focus:outline-none focus:border-[#14533C]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-medium border border-[#14533C] text-[#14533C] rounded-md hover:bg-[#14533C] hover:text-white transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="mt-1.5 text-xs text-[#7D1D3C]">{promoError}</p>}
                    {promoCode && (
                      <div className="mt-2 flex items-center justify-between text-xs text-[#14533C]">
                        <span>Code {promoCode} applied (10% off)</span>
                        <button
                          type="button"
                          onClick={() => setPromoCode(null)}
                          className="underline text-[#4E5D56] hover:text-[#0F1D17] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </form>
                </div>
              )}
            </>
          )}

          {view === 'checkout' && (
            <form id="leorun-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label htmlFor="co-name" className="block text-xs font-medium text-[#0F1D17] mb-1.5">
                  Full name
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D6DCD7] rounded-md focus:outline-none focus:border-[#14533C]"
                />
              </div>

              <div>
                <label htmlFor="co-email" className="block text-xs font-medium text-[#0F1D17] mb-1.5">
                  Email address
                </label>
                <input
                  id="co-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D6DCD7] rounded-md focus:outline-none focus:border-[#14533C]"
                />
              </div>

              <div>
                <label htmlFor="co-address" className="block text-xs font-medium text-[#0F1D17] mb-1.5">
                  Street address
                </label>
                <input
                  id="co-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D6DCD7] rounded-md focus:outline-none focus:border-[#14533C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="co-city" className="block text-xs font-medium text-[#0F1D17] mb-1.5">
                    City
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D6DCD7] rounded-md focus:outline-none focus:border-[#14533C]"
                  />
                </div>
                <div>
                  <label htmlFor="co-postal" className="block text-xs font-medium text-[#0F1D17] mb-1.5">
                    Postal code
                  </label>
                  <input
                    id="co-postal"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D6DCD7] rounded-md focus:outline-none focus:border-[#14533C]"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAECE9]">
                <span className="block text-xs font-medium text-[#0F1D17] mb-2.5">Payment method</span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2.5 px-3 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#14533C] text-white border-[#14533C]'
                        : 'bg-white text-[#0F1D17] border-[#D6DCD7] hover:border-[#14533C]'
                    }`}
                  >
                    Card (Demo)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`py-2.5 px-3 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#14533C] text-white border-[#14533C]'
                        : 'bg-white text-[#0F1D17] border-[#D6DCD7] hover:border-[#14533C]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>

              {formError && <p className="text-xs text-[#7D1D3C]">{formError}</p>}

              <p className="text-[11px] leading-relaxed text-[#4E5D56] pt-1">
                Storefront demonstration: no real payment is charged. Order confirmation is saved locally to your browser.
              </p>
            </form>
          )}

          {view === 'confirmation' && latestOrder && (
            <div className="py-6 space-y-6">
              <div className="text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-[#14533C] mx-auto" />
                <h3 className="font-serif text-3xl font-semibold text-[#0F1D17]">
                  Thank you, {latestOrder.customerName.split(' ')[0]}
                </h3>
                <p className="text-sm text-[#4E5D56] tabular-nums">
                  Order #{latestOrder.id} confirmed — preparing shipment
                </p>
              </div>

              <div className="p-4 rounded-md bg-[#F4F6F4] border border-[#D6DCD7] space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#4E5D56]">Date</span>
                  <span className="font-medium text-[#0F1D17]">{latestOrder.createdAt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4E5D56]">Ship to</span>
                  <span className="font-medium text-[#0F1D17] text-right">
                    {latestOrder.address}, {latestOrder.city} {latestOrder.postalCode}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4E5D56]">Payment</span>
                  <span className="font-medium text-[#0F1D17]">
                    {latestOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card (Demo)'}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#D6DCD7] space-y-1.5">
                  {latestOrder.items.map((item) => (
                    <div key={item.key} className="flex justify-between gap-2">
                      <span className="text-[#0F1D17]">
                        {item.quantity} × {item.name} ({item.size})
                      </span>
                      <span className="tabular-nums font-medium">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#D6DCD7] flex justify-between text-sm font-semibold text-[#14533C]">
                  <span>Total</span>
                  <span className="tabular-nums">${latestOrder.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setView('orders')}
                  className="flex-1 py-2.5 px-4 text-xs font-medium border border-[#14533C] text-[#14533C] rounded-md hover:bg-[#E6EFE9] transition-colors cursor-pointer"
                >
                  View History
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setView('bag');
                    onClose();
                  }}
                  className="flex-1 py-2.5 px-4 text-xs font-medium bg-[#14533C] text-white rounded-md hover:bg-[#0E3D2C] transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}

          {view === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <p className="text-sm text-[#4E5D56] text-center py-12">No orders placed yet.</p>
              ) : (
                orders.map((ord) => (
                  <div key={ord.id} className="p-4 border border-[#D6DCD7] rounded-md space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F1D17] tabular-nums">
                        <Receipt className="w-3.5 h-3.5 text-[#14533C]" />
                        Order #{ord.id}
                      </span>
                      <span className="text-[#4E5D56]">{ord.createdAt}</span>
                    </div>
                    <p className="text-[#4E5D56]">
                      {ord.items.reduce((s, i) => s + i.quantity, 0)} items ·{' '}
                      {ord.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card (Demo)'}
                    </p>
                    <div className="pt-2 border-t border-[#EAECE9] flex justify-between font-medium text-[#14533C]">
                      <span>Total</span>
                      <span className="tabular-nums">${ord.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Sticky summary footer */}
        {(view === 'bag' || view === 'checkout') && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#D6DCD7] bg-[#F4F6F4] space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#4E5D56]">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#14533C]">
                  <span>Discount ({promoCode})</span>
                  <span className="tabular-nums">−${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#4E5D56]">
                <span>Shipping</span>
                <span className="tabular-nums">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="pt-2 border-t border-[#D6DCD7] flex justify-between text-sm font-semibold text-[#0F1D17]">
                <span>Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            {view === 'bag' ? (
              <button
                type="button"
                onClick={() => setView('checkout')}
                className="w-full py-3 px-5 text-sm font-medium bg-[#14533C] text-white rounded-md hover:bg-[#0E3D2C] transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="leorun-checkout-form"
                className="w-full py-3 px-5 text-sm font-medium bg-[#14533C] text-white rounded-md hover:bg-[#0E3D2C] transition-colors cursor-pointer tabular-nums"
              >
                Place Order — ${total.toFixed(2)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
