import React from "react";
import type { Product } from "../../../entities/product";
import itemStyles from "./cart-item.module.css";

interface Props {
  product: Product;
  onRemove: () => void;
}

function CartItemComponent({ product, onRemove }: Props) {
  return (
    <li className={itemStyles.item}>
      <img src={product.image} alt={product.name} className={itemStyles.pic} />
      <div className={itemStyles.body}>
        <div className={itemStyles.title}>{product.name}</div>
        <div className={itemStyles.price}>{product.price}€</div>
      </div>
      <button
        className={itemStyles.remove}
        onClick={onRemove}
        aria-label={`Удалить ${product.name}`}
      >
        ×
      </button>
    </li>
  );
}

export default React.memo(
  CartItemComponent,
  (prev, next) => prev.product.id === next.product.id
);
