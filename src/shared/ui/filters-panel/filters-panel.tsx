import { NavLink } from "react-router";
import { ROUTES } from "../../router";
import classes from "./filters-panel.module.css";

export default function FiltersPanel() {
  return (
    <div className={classes.panelWrapper}>
      <p className={classes.subtitle}>
        Выберите категорию, отсортируйте и добавьте в корзину
      </p>
      <div
        className={classes.categoryPills}
        role="tablist"
        aria-label="Категории"
      >
        <NavLink
          to={ROUTES.CLOTHES}
          role="tab"
          className={({ isActive }) =>
            `${classes.pill} ${isActive ? classes.pillActive : ""}`
          }
        >
          Одежда
        </NavLink>

        <NavLink
          to={ROUTES.FOOD}
          role="tab"
          className={({ isActive }) =>
            `${classes.pill} ${isActive ? classes.pillActive : ""}`
          }
        >
          Еда
        </NavLink>

        <NavLink
          to={ROUTES.ELECTRONICS}
          role="tab"
          className={({ isActive }) =>
            `${classes.pill} ${isActive ? classes.pillActive : ""}`
          }
        >
          Электроника
        </NavLink>
      </div>
    </div>
  );
}
