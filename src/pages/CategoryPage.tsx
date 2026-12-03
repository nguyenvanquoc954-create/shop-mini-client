import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProductsByCategory } from "../services/productService";

export default function CategoryPage() {
  const { name = "" } = useParams(); // React Router đã tự giải mã %20, tiếng Việt...
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProductsByCategory(name)
      .then((data) => setItems(data))
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) return <p className="container status">Đang tải...</p>;

  return (
    <>
      <ProductList title={`Danh mục: ${name}`} items={items} />
      <p className="container back-link">
        <Link to="/">← Về trang chủ</Link>
      </p>
    </>
  );
}