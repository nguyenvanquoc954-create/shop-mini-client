import type { Product } from "../data/products";

// Buổi 4: đọc file JSON tĩnh trong thư mục public (đóng vai "API giả").
// Buổi 7 sẽ đổi sang gọi API thật của back-end.
const DATA_URL = "/data/products.json";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(DATA_URL);
  if (!res.ok) {
    throw new Error(`Không tải được danh sách sản phẩm (mã lỗi ${res.status})`);
  }
  return res.json();
}

export async function getProductById(id: number): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.id === id);
}

// ----- Bài tập về nhà -----
export async function getProductsByCategory(category: string): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.category === category);
}

// Sản phẩm tương tự: cùng danh mục, bỏ sản phẩm đang xem, tối đa `limit` sản phẩm
export async function getRelatedProducts(product: Product, limit = 3): Promise<Product[]> {
  const products = await getProducts();
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}