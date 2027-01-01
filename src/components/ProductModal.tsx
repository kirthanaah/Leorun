import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { CUSTOM_PRINT_FEE } from '../data/products';
import { CustomPrint, Product } from '../types';
import { BootArtwork } from './BootArtwork';
import { JerseyArtwork } from './JerseyArtwork';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (payload: {
    product: Product;
    size: string;
    quantity: number;
    customPrint?: CustomPrint;
  }) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToBag }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [enablePrint, setEnablePrint] = useState(false);
  const [printName, setPrintName] = useState('');
  const [printNumber, setPrintNumber] = useState('');
  const [showBackPreview, setShowBackPreview] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[Math.min(2, product.sizes.length - 1)] ?? product.sizes[0]);
    setQuantity(1);
    setEnablePrint(false);
    setPrintName('');
    setPrintNumber('');
    setShowBackPreview(false);
    setImgFailed(false);
    setAdded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const hasPrintValues = enablePrint && (printName.trim().length > 0 || printNumber.trim().length > 0);
  const unitPrice = product.price + (hasPrintValues ? CUSTOM_PRINT_FEE : 0);
  const lineTotal = unitPrice * quantity;

  const handleAdd = () => {
    onAddToBag({
      product,
      size: selectedSize,
      quantity,
      customPrint: hasPrintValues
        ? {
            name: printName.trim().toUpperCase(),
            number: printNumber.trim().replace(/[^0-9]/g, '').slice(0, 2),
          }
        : undefined,
    });
    setAdded(true);
    setTimeout(() => {
      onClose();
    }, 360);
  };

  const renderPreview = () => {
    if (product.customizable && showBackPreview) {
      return (
        <JerseyArtwork
          club={product.club}
          edition={product.edition ?? 'home'}
          view="back"
          customVisual={product.kitVisual}
          printName={enablePrint ? printName : ''}
          printNumber={enablePrint ? printNumber : ''}
        />
      );
    }

    if (product.image && !imgFailed) {
      return (
        <img
          src={product.image}
          alt={product.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      );
    }

    if (product.category === 'boots' && product.bootVisual) {
      return <BootArtwork boot={product.bootVisual} label={product.name} />;
    }

    return (
      <JerseyArtwork
        club={product.club}
        edition={product.edition ?? 'home'}
        view="front"
        customVisual={product.kitVisual}
      />
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F1D17]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-lg border border-[#D6DCD7] shadow-xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gallery column */}
        <div className="md:col-span-6 bg-[#EAECE9] flex flex-col justify-between">
          <div className="aspect-[4/3] md:aspect-auto md:flex-1 w-full relative overflow-hidden">
            {renderPreview()}
          </div>

          {product.customizable && (
            <div className="px-5 py-3 border-t border-[#D6DCD7] bg-[#F4F6F4] flex items-center justify-between text-xs">
              <span className="text-[#4E5D56]">View angle</span>
              <div className="inline-flex gap-1">
                <button
                  type="button"
                  onClick={() => setShowBackPreview(false)}
                  className={`px-3 py-1 rounded-sm font-medium cursor-pointer transition-colors ${
                    !showBackPreview ? 'bg-[#14533C] text-white' : 'text-[#4E5D56] hover:text-[#0F1D17]'
                  }`}
                >
                  Front
                </button>
                <button
                  type="button"
                  onClick={() => setShowBackPreview(true)}
                  className={`px-3 py-1 rounded-sm font-medium cursor-pointer transition-colors ${
                    showBackPreview ? 'bg-[#14533C] text-white' : 'text-[#4E5D56] hover:text-[#0F1D17]'
                  }`}
                >
                  Back Preview
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Contiguous purchase module */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#4E5D56]">
                  {product.clubLabel} <span aria-hidden="true">·</span> {product.categoryLabel}{' '}
                  <span aria-hidden="true">·</span> {product.availability}
                </p>
                <h2
                  id="product-modal-title"
                  className="mt-1 font-serif text-3xl font-semibold text-[#0F1D17] leading-tight"
                >
                  {product.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product detail"
                className="p-2 -mr-2 -mt-2 text-[#4E5D56] hover:text-[#0F1D17] rounded-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xl font-semibold text-[#14533C] tabular-nums">
              ${unitPrice}
              {hasPrintValues && (
                <span className="ml-2 text-xs font-normal text-[#4E5D56]">
                  (includes ${CUSTOM_PRINT_FEE} custom print)
                </span>
              )}
            </p>

            <p className="text-sm leading-relaxed text-[#4E5D56]">{product.description}</p>

            {/* Size picker */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="font-medium text-[#0F1D17]">
                  Select {product.category === 'jersey' ? 'size' : 'EU size'}
                </span>
                <span className="text-[#4E5D56]">True to size</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[3.25rem] px-3 py-2 text-xs font-medium rounded-md border transition-colors tabular-nums cursor-pointer ${
                        active
                          ? 'bg-[#14533C] text-white border-[#14533C]'
                          : 'bg-white text-[#0F1D17] border-[#D6DCD7] hover:border-[#14533C]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional custom printing */}
            {product.customizable && (
              <div className="pt-4 border-t border-[#D6DCD7]">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-xs font-medium text-[#0F1D17]">
                    Add custom back name &amp; number (+${CUSTOM_PRINT_FEE})
                  </span>
                  <input
                    type="checkbox"
                    checked={enablePrint}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setEnablePrint(next);
                      if (next) setShowBackPreview(true);
                    }}
                    className="w-4 h-4 accent-[#14533C] cursor-pointer"
                  />
                </label>

                {enablePrint && (
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <input
                        type="text"
                        maxLength={12}
                        value={printName}
                        onChange={(e) => {
                          setPrintName(e.target.value);
                          setShowBackPreview(true);
                        }}
                        placeholder="Back name (e.g. MESSI)"
                        aria-label="Custom back name"
                        className="w-full px-3 py-2 text-sm bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] uppercase placeholder:normal-case placeholder:text-[#7A8881] focus:outline-none focus:border-[#14533C]"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        maxLength={2}
                        inputMode="numeric"
                        value={printNumber}
                        onChange={(e) => {
                          setPrintNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 2));
                          setShowBackPreview(true);
                        }}
                        placeholder="No. 10"
                        aria-label="Custom jersey number"
                        className="w-full px-3 py-2 text-sm bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] tabular-nums placeholder:text-[#7A8881] focus:outline-none focus:border-[#14533C]"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Technical specifications */}
            <dl className="pt-4 border-t border-[#D6DCD7] space-y-2 text-xs">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-4">
                  <dt className="text-[#4E5D56] shrink-0">{spec.label}</dt>
                  <dd className="text-[#0F1D17] text-right font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quantity + Add CTA */}
          <div className="pt-4 border-t border-[#D6DCD7] flex items-center gap-3">
            <div className="inline-flex items-center border border-[#D6DCD7] rounded-md bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-2.5 text-[#4E5D56] hover:text-[#0F1D17] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-medium tabular-nums text-[#0F1D17]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(9, q + 1))}
                aria-label="Increase quantity"
                className="p-2.5 text-[#4E5D56] hover:text-[#0F1D17] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#14533C] text-white rounded-md hover:bg-[#0E3D2C] transition-colors cursor-pointer whitespace-nowrap"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  Added to Bag
                </>
              ) : (
                <span className="tabular-nums">Add to Bag — ${lineTotal}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
