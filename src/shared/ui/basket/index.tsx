import classes from "./index.module.css";
import basket from "../../../assets/basket.svg";

import { toggleCart } from "../../../features/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "../../../app/redux/hooks";

export default function Basket() {
  const dispatch = useAppDispatch();
  const count = useAppSelector((s) => s.cart.items.length);

  return (
    <button
      type="button"
      className={classes.button}
      aria-label="Открыть корзину"
      aria-haspopup="dialog"
      aria-expanded={false}
      onClick={() => dispatch(toggleCart())}
    >
      <div className={classes.boxImg}>
        <img className={classes.img} src={basket} alt="basket" />
      </div>
      {count > 0 && <span className={classes.badge}>{count}</span>}
    </button>
  );
}
