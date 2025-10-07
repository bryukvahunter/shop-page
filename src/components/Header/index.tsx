import classes from "./index.module.css";
import img from "../../assets/react-logo.svg";
import Basket from "../Basket";

export default function Header() {
  return (
    <header className={classes.header}>
      <div className={classes.imgBox}>
        <img className={classes.img} src={img} alt="logo" />
      </div>
      <Basket />
    </header>
  );
}
