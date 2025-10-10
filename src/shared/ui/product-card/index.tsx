import { useAppDispatch } from "../../../app/redux/hooks";
import type { Product } from "../../../entities/product";
import { addToCart } from "../../../features/cart/cartSlice";
import styles from "./index.module.css";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const dispatch = useAppDispatch();
  return (
    <li>
      <a href="#" className={styles.cardLink} aria-label="Открыть товар">
        <div className={styles.cardImage} aria-hidden="true">
          <div className={styles.imageStub}>
            <img className={styles.pic} src={product.image} alt="" />
          </div>
        </div>
        <div className={styles.cardBody}>
          <h2 className={styles.cardTitle}>{product.name}</h2>
          <p className={styles.cardMeta}>
            Артикул: {Math.floor(Math.random() * 10)}
          </p>
          <div className={styles.cardPriceRow}>
            <span className={styles.cardPrice}>{product.price}€</span>
            <button
              className={styles.cartBtn}
              aria-label="Добавить в корзину"
              onClick={() => dispatch(addToCart(product))}
            >
              В корзину
            </button>
          </div>
        </div>
      </a>
    </li>
  );
}
