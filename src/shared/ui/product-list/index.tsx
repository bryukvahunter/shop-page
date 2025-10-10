import type { Product } from "../../../entities/product";
import ProductCard from "../product-card";
import styles from "./index.module.css";

interface ProductListProps {
  data: Product[];
  sort: string;
  order: "asc" | "desc";
  page: number;
  onSortChange: (value: string) => void;
  onOrderToggle: () => void;
  onPageChange: (page: number) => void;
}

export default function ProductList({
  data,
  sort,
  order,
  page,
  onSortChange,
  onOrderToggle,
  onPageChange,
}: ProductListProps) {
  return (
    <section className={styles.catalog}>
      <div className={styles.container}>
        <div className={styles.controls}>
          <div className={styles.sortGroup}>
            <label htmlFor="sort-by">Сортировка:</label>
            <select
              id="sort-by"
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="name">Название</option>
              <option value="price">Цена</option>
            </select>
            <button onClick={onOrderToggle}>
              {order === "asc" ? "↑" : "↓"}
            </button>
          </div>
        </div>

        <ul className={styles.grid}>
          {data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>

        <div className={styles.pagination}>
          <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
            ←
          </button>
          <span>{page}</span>
          <button onClick={() => onPageChange(page + 1)}>→</button>
        </div>
      </div>
    </section>
  );
}
