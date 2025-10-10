import classes from "./index.module.css";
import img from "../../../assets/react-logo.svg";
import Basket from "../basket";
import FiltersPanel from "../filters-panel/filters-panel";
import { Link } from "react-router";
import { ROUTES } from "../../router";
import CartDrawer from "../basket-drawer";

export default function Header() {
  return (
    <header className={classes.header}>
      <Link to={ROUTES.HOME} className={classes.imgBox}>
        <img className={classes.img} src={img} alt="logo" />
      </Link>
      <FiltersPanel />
      <Basket />
      <CartDrawer />
    </header>
  );
}
