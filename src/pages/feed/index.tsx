import { useSearchParams } from "react-router";
import { useGetProductsQuery } from "../../shared/api/productApi";
import ProductList from "../../shared/ui/product-list";

export default function FeedPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const sort = searchParams.get("sort") || "name";
  const order = (searchParams.get("order") as "asc" | "desc") || "asc";

  const { data, isLoading } = useGetProductsQuery({
    _sort: sort,
    _order: order,
    _page: page,
    _limit: 24,
  });

  if (isLoading) return <p>...Загрузка</p>;

  const handleSortChange = (newSort: string) => {
    setSearchParams({ sort: newSort, order, page: String(page) });
  };

  const handleOrderToggle = () => {
    setSearchParams({
      sort,
      order: order === "asc" ? "desc" : "asc",
      page: String(page),
    });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams({ sort, order, page: String(newPage) });
  };

  return (
    <div className="container">
      <ProductList
        data={data || []}
        sort={sort}
        order={order}
        onSortChange={handleSortChange}
        onOrderToggle={handleOrderToggle}
        onPageChange={handlePageChange}
        page={page}
      />
    </div>
  );
}
