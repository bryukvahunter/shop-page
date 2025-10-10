import { useEffect, useCallback } from "react";
import styles from "./index.module.css";
import { closeCart, removeFromCart } from "../../../features/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "../../../app/redux/hooks";
import CartItem from "./cart-item";

export default function CartDrawer() {
  const dispatch = useAppDispatch();
  const { items, open } = useAppSelector((s) => s.cart);

  const onClose = useCallback(() => dispatch(closeCart()), [dispatch]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.show : ""}`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        className={`${styles.drawer} ${open ? styles.open : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Корзина"
      >
        <header className={styles.header}>
          <h2>Корзина</h2>
          <button
            aria-label="Закрыть корзину"
            onClick={onClose}
            className={styles.closeBtn}
          >
            ✕
          </button>
        </header>

        <div className={styles.content}>
          {items.length === 0 ? (
            <div className={styles.empty}>Корзина пуста</div>
          ) : (
            <ul className={styles.list}>
              {items.map((p) => (
                <CartItem
                  key={p.id}
                  product={p}
                  onRemove={() => dispatch(removeFromCart(p.id))}
                />
              ))}
            </ul>
          )}
        </div>

        <footer className={styles.footer}>
          <div>Всего: {items.reduce((s, i) => s + i.price, 0)}€</div>
          <button className={styles.checkoutBtn} disabled={items.length === 0}>
            Оформить
          </button>
        </footer>
      </aside>
    </>
  );
}
