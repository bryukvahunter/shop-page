import classes from "./index.module.css";
import basket from "../../assets/basket.svg";

export default function Basket() {
  return (
    <button type="button" className={classes.button}>
      <div className={classes.boxImg}>
        <img className={classes.img} src={basket} alt="basket" />
      </div>
    </button>
  );
}
