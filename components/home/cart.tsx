"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { homeData, type Product } from "@/data/home";

type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addItem: (product: Product) => void;
  decreaseItem: (productName: string) => void;
  removeItem: (productName: string) => void;
  quantityFor: (productName: string) => number;
};

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = "raabees-cart";
const CART_CHANGE_EVENT = "raabees-cart-change";

let cachedCartRaw: string | null = null;
let cachedCartItems: CartItem[] = [];

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Partial<CartItem>;
  return (
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    Boolean(
      item.product &&
      typeof item.product.name === "string" &&
      typeof item.product.category === "string" &&
      typeof item.product.price === "string",
    )
  );
}

function readCart() {
  if (typeof window === "undefined") {
    return [];
  }

  const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);

  if (storedCart === cachedCartRaw) {
    return cachedCartItems;
  }

  cachedCartRaw = storedCart;

  if (!storedCart) {
    cachedCartItems = [];
    return cachedCartItems;
  }

  try {
    const parsedCart: unknown = JSON.parse(storedCart);
    cachedCartItems = Array.isArray(parsedCart)
      ? parsedCart.filter(isCartItem)
      : [];
  } catch {
    window.localStorage.removeItem(CART_STORAGE_KEY);
    cachedCartRaw = null;
    cachedCartItems = [];
  }

  return cachedCartItems;
}

function subscribeToCart(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CART_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CART_CHANGE_EVENT, onStoreChange);
  };
}

function persistCart(items: CartItem[]) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_CHANGE_EVENT));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    readCart,
    () => cachedCartItems,
  );

  const addItem = useCallback((product: Product) => {
    const existingItem = items.find(
      (item) => item.product.name === product.name,
    );

    if (existingItem) {
      persistCart(
        items.map((item) =>
          item.product.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
      return;
    }

    persistCart([...items, { product, quantity: 1 }]);
  }, [items]);

  const decreaseItem = useCallback((productName: string) => {
    persistCart(
      items
        .map((item) =>
          item.product.name === productName
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, [items]);

  const removeItem = useCallback((productName: string) => {
    persistCart(
      items.filter((item) => item.product.name !== productName),
    );
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      addItem,
      decreaseItem,
      removeItem,
      quantityFor: (productName: string) =>
        items.find((item) => item.product.name === productName)?.quantity ?? 0,
    }),
    [items, addItem, decreaseItem, removeItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

function parsePrice(price: string) {
  return Number(price.replace(/\s|Ar/g, ""));
}

export function CartDrawer() {
  const { items, itemCount, addItem, decreaseItem, removeItem } = useCart();
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    closeButtonRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const total = items.reduce(
    (sum, item) => sum + parsePrice(item.product.price) * item.quantity,
    0,
  );
  const message = encodeURIComponent(
    [
      "Bonjour RaaBeeS, je souhaite commander :",
      ...items.map(
        (item) =>
          `- ${item.quantity} × ${item.product.name} (${item.product.price})`,
      ),
      `Total indicatif : ${total.toLocaleString("fr-FR")} Ar`,
      "Pouvez-vous confirmer la disponibilité et les frais de livraison ?",
    ].join("\n"),
  );
  const whatsappHref = `https://wa.me/${homeData.footer.whatsappPhone}?text=${message}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-controls="cart-drawer"
        aria-expanded={open}
        className="fixed right-4 bottom-4 z-40 flex min-h-12 items-center gap-3 border border-stone-900 bg-stone-50 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-stone-900 transition-colors hover:bg-stone-900 hover:text-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 md:right-8 md:bottom-8"
      >
        Panier
        <span className="flex size-6 items-center justify-center bg-stone-900 text-[0.65rem] text-stone-50">
          {itemCount}
        </span>
      </button>

      <div
        className={`fixed inset-0 z-[70] transition ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <button
          type="button"
          aria-label="Fermer le panier"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-stone-950/45 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          id="cart-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-title"
          inert={!open}
          className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-stone-50 text-stone-900 transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-stone-300 px-4 py-5 md:px-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                Votre sélection
              </p>
              <h2 id="cart-title" className="mt-1 font-serif text-3xl">
                Panier ({itemCount})
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer le panier"
              className="flex size-11 items-center justify-center border border-stone-900 text-xl transition-colors hover:bg-stone-900 hover:text-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
            >
              ×
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
            {items.length === 0 ? (
              <p className="text-sm leading-6 text-stone-600">
                Votre panier est vide. Ajoutez un produit depuis les collections.
              </p>
            ) : (
              <ul className="grid gap-6">
                {items.map((item) => (
                  <li
                    key={item.product.name}
                    className="border-b border-stone-300 pb-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-stone-500">
                          {item.product.category}
                        </p>
                        <h3 className="mt-2 font-serif text-xl">
                          {item.product.name}
                        </h3>
                        <p className="mt-1 text-sm text-stone-600">
                          {item.product.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.product.name)}
                        className="text-xs uppercase tracking-[0.14em] text-stone-500 underline underline-offset-4 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
                      >
                        Retirer
                      </button>
                    </div>

                    <div
                      className="mt-4 flex w-fit items-center border border-stone-900"
                      aria-label={`Quantité de ${item.product.name}`}
                    >
                      <button
                        type="button"
                        onClick={() => decreaseItem(item.product.name)}
                        aria-label={`Retirer une unité de ${item.product.name}`}
                        className="flex size-11 items-center justify-center hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-stone-900"
                      >
                        −
                      </button>
                      <span
                        className="min-w-11 text-center text-sm tabular-nums"
                        aria-live="polite"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => addItem(item.product)}
                        aria-label={`Ajouter une unité de ${item.product.name}`}
                        className="flex size-11 items-center justify-center hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-stone-900"
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-stone-300 px-4 py-5 md:px-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
                Total indicatif
              </span>
              <strong className="font-serif text-xl tabular-nums">
                {total.toLocaleString("fr-FR")} Ar
              </strong>
            </div>
            {items.length > 0 ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center bg-stone-900 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-stone-50 transition-colors hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                Commander tout sur WhatsApp
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="flex min-h-12 w-full items-center justify-center bg-stone-300 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500"
              >
                Panier vide
              </button>
            )}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 block text-center text-xs uppercase tracking-[0.16em] underline underline-offset-4"
            >
              Besoin d’aide ?
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
