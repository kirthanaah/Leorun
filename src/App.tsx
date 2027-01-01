import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CustomizerSection } from './components/CustomizerSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductModal } from './components/ProductModal';
import { CLUB_PALETTES, CUSTOM_PRINT_FEE, PRODUCTS } from './data/products';
import { CartItem, ClubId, CustomPrint, KitEdition, OrderRecord, Product, ProductCategory } from './types';

const CART_STORAGE_KEY = 'leorun_cart_v1';
const ORDERS_STORAGE_KEY = 'leorun_orders_v1';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedClub, setSelectedClub] = useState<ClubId | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => readStored<CartItem[]>(CART_STORAGE_KEY, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStored<OrderRecord[]>(ORDERS_STORAGE_KEY, []));

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavFilter = (section: string, category?: 'all' | 'jersey' | 'boots') => {
    if (category) {
      setSelectedCategory(category);
    }
    scrollToSection(section);
  };

  const handleSelectClubFromHeroOrFooter = (club: ClubId | 'all') => {
    setSelectedClub(club);
    setSelectedCategory('all');
    scrollToSection('catalog');
  };

  const mergeCartItem = (newItem: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.key === newItem.key);
      if (existing) {
        return prev.map((item) =>
          item.key === newItem.key ? { ...item, quantity: Math.min(9, item.quantity + newItem.quantity) } : item
        );
      }
      return [...prev, newItem];
    });
    setIsBagOpen(true);
  };

  const handleAddProduct = ({
    product,
    size,
    quantity,
    customPrint,
  }: {
    product: Product;
    size: string;
    quantity: number;
    customPrint?: CustomPrint;
  }) => {
    const printSuffix = customPrint ? `${customPrint.name}-${customPrint.number}` : 'plain';
    const unitPrice = product.price + (customPrint ? CUSTOM_PRINT_FEE : 0);
    mergeCartItem({
      key: `${product.id}-${size}-${printSuffix}`,
      productId: product.id,
      name: product.name,
      clubLabel: product.clubLabel,
      category: product.category,
      size,
      price: unitPrice,
      quantity,
      image: product.image,
      club: product.club,
      edition: product.edition,
      kitVisual: product.kitVisual,
      bootVisual: product.bootVisual,
      customPrint,
    });
  };

  const handleAddCustomKit = ({
    club,
    edition,
    size,
    customPrint,
    price,
  }: {
    club: ClubId;
    edition: KitEdition;
    size: string;
    customPrint?: CustomPrint;
    price: number;
  }) => {
    const palette = CLUB_PALETTES[club];
    const edInfo = palette.editions[edition];
    const printSuffix = customPrint ? `${customPrint.name}-${customPrint.number}` : 'plain';
    mergeCartItem({
      key: `custom-${club}-${edition}-${size}-${printSuffix}`,
      productId: `custom-${club}-${edition}`,
      name: `${palette.label} ${edInfo.label}`,
      clubLabel: palette.label,
      category: 'jersey',
      size,
      price,
      quantity: 1,
      club,
      edition,
      customPrint,
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F4] text-[#0F1D17]">
      <Header bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} onQuickFilter={handleNavFilter} />

      <main className="flex-1">
        <Hero
          totalItems={PRODUCTS.length}
          onSelectClub={handleSelectClubFromHeroOrFooter}
          onJumpCustomizer={() => scrollToSection('customizer')}
        />

        <CatalogSection
          products={PRODUCTS}
          selectedClub={selectedClub}
          onClubChange={setSelectedClub}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onSelectProduct={setActiveProduct}
        />

        <CustomizerSection onAddCustomKit={handleAddCustomKit} />
      </main>

      <Footer onSelectClub={handleSelectClubFromHeroOrFooter} onOpenBag={() => setIsBagOpen(true)} />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddProduct}
      />

      <CartDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={cart}
        orders={orders}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}
