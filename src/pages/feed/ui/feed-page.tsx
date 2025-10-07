import { Link } from "react-router";
import { ROUTES } from "../../../shared/router";
import classes from "./feed-page.module.css";

export default function FeedPage() {
  return (
    <div className="container">
      <div className={classes.feedPageWrapper}>
        <h1>Выберите категорию товара</h1>
        <div className={classes.filters}>
          <Link to={ROUTES.CLOTHES}>
            <button>Clothes</button>
          </Link>

          <Link to={ROUTES.FOOD}>
            <button>Food</button>
          </Link>

          <Link to={ROUTES.ELECTRONICS}>
            <button>Electronics</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
