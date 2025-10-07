import styles from "./index.module.css";

export default function CatalogPage() {
  return (
    <section className={styles.catalog} aria-labelledby="catalog-heading">
      <div className={styles.container}>
        <header className={styles.headerRow}>
          <h1 id="catalog-heading" className={styles.title}>
            Каталог
          </h1>
          <p className={styles.subtitle}>
            Выберите категорию, отсортируйте и добавьте в корзину
          </p>
        </header>

        <div
          className={styles.controls}
          role="region"
          aria-label="Фильтры и сортировка"
        >
          <div className={styles.leftControls}>
            <div
              className={styles.categoryPills}
              role="tablist"
              aria-label="Категории"
            >
              <button
                role="tab"
                aria-selected="true"
                className={`${styles.pill} ${styles.pillActive}`}
              >
                Еда
              </button>
              <button role="tab" aria-selected="false" className={styles.pill}>
                Одежда
              </button>
              <button role="tab" aria-selected="false" className={styles.pill}>
                Электроника
              </button>
            </div>

            <div className={styles.sortGroup}>
              <label htmlFor="sort-by" className={styles.label}>
                Сортировка:
              </label>
              <div className={styles.sortControls}>
                <select
                  id="sort-by"
                  className={styles.select}
                  aria-label="Поле сортировки"
                >
                  <option value="name">Название</option>
                  <option value="price">Цена</option>
                </select>
                <button
                  className={styles.toggle}
                  aria-label="Сменить направление сортировки"
                >
                  ↑
                </button>
              </div>
            </div>
          </div>

          <div className={styles.rightControls}>
            <div className={styles.total} aria-live="polite">
              Найдено товаров: 36
            </div>
            <div className={styles.pageSize}>
              <label htmlFor="page-size" className={styles.label}>
                На странице:
              </label>
              <select id="page-size" className={styles.select}>
                <option value="12">12</option>
                <option value="24">24</option>
                <option value="48">48</option>
              </select>
            </div>
          </div>
        </div>

        <div className={styles.gridWrap}>
          <ul className={styles.grid} aria-label="Список товаров">
            {Array.from({ length: 12 }).map((_, i) => (
              <li key={i} className={styles.card}>
                <a
                  href="#"
                  className={styles.cardLink}
                  aria-label="Открыть товар"
                >
                  <div className={styles.cardImage} aria-hidden="true">
                    <div className={styles.imageStub}>IMG</div>
                  </div>
                  <div className={styles.cardBody}>
                    <h2 className={styles.cardTitle}>Название товара</h2>
                    <p className={styles.cardMeta}>Артикул: 000{i + 1}</p>
                    <div className={styles.cardPriceRow}>
                      <span className={styles.cardPrice}>1999 ₽</span>
                      <button
                        className={styles.cartBtn}
                        aria-label="Добавить в корзину"
                      >
                        В корзину
                      </button>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.empty} hidden>
          <div className={styles.emptyIcon} aria-hidden="true">
            🗂️
          </div>
          <h2 className={styles.emptyTitle}>
            По вашему фильтру ничего не найдено
          </h2>
          <p className={styles.emptyText}>
            Попробуйте изменить категорию или параметры сортировки
          </p>
          <button className={styles.resetBtn}>Сбросить фильтры</button>
        </div>

        <nav className={styles.pagination} aria-label="Постраничная навигация">
          <button
            className={styles.pageBtn}
            aria-label="Предыдущая страница"
            disabled
          >
            ←
          </button>
          <ul className={styles.pageList}>
            <li>
              <button
                className={`${styles.pageNumber} ${styles.pageNumberActive}`}
                aria-current="page"
              >
                1
              </button>
            </li>
            <li>
              <button className={styles.pageNumber}>2</button>
            </li>
            <li>
              <button className={styles.pageNumber}>3</button>
            </li>
            <li>
              <span className={styles.pageEllipsis}>…</span>
            </li>
            <li>
              <button className={styles.pageNumber}>10</button>
            </li>
          </ul>
          <button className={styles.pageBtn} aria-label="Следующая страница">
            →
          </button>
        </nav>
      </div>
    </section>
  );
}
