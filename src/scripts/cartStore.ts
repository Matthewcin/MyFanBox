export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image?: string;
}

const STORAGE_KEY = 'myfanbox_cart_v1';

export function formatCOP(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(value);
}

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[], openDrawer = false) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(
    new CustomEvent('myfanbox:cart-updated', {
      detail: { items, openDrawer }
    })
  );
}

export function addToCart(product: Omit<CartItem, 'quantity'>, quantity = 1) {
  const items = getCart();
  const normalizedSize = product.size || 'Única';
  const index = items.findIndex(
    (item) => item.id === product.id && item.size === normalizedSize
  );

  if (index > -1) {
    items[index].quantity += quantity;
  } else {
    items.push({
      ...product,
      size: normalizedSize,
      quantity
    });
  }

  saveCart(items, true);
}

export function updateItemQuantity(id: string, size: string, delta: number) {
  const items = getCart();
  const index = items.findIndex((item) => item.id === id && item.size === size);
  if (index === -1) return;

  items[index].quantity += delta;
  if (items[index].quantity <= 0) {
    items.splice(index, 1);
  }

  saveCart(items, false);
}

export function removeFromCart(id: string, size: string) {
  const items = getCart().filter(
    (item) => !(item.id === id && item.size === size)
  );
  saveCart(items, false);
}

export function clearCart() {
  saveCart([], false);
}