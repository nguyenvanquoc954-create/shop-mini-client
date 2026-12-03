export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  description?: string;
};

// Đổi đuôi ảnh tại đây nếu ảnh của bạn không phải .jpg (ví dụ ".png" hoặc ".webp")
const IMAGE_EXT = ".jpg";

// Ảnh nằm trong public/fileuploads/, tên ảnh trùng với tên sản phẩm
const img = (name: string) => `/fileuploads/${encodeURIComponent(name)}${IMAGE_EXT}`;

export const products: Product[] = [
  {
    id: 1,
    name: "Nike Áo thun Dri-FIT Miler chạy bộ",
    price: 790000,
    category: "Áo thun",
    image: img("Nike Áo thun Dri-FIT Miler chạy bộ"),
    stock: 25,
  },
  {
    id: 2,
    name: "Nike Áo hoodie Sportswear Club Fleece",
    price: 1490000,
    category: "Áo hoodie",
    image: img("Nike Áo hoodie Sportswear Club Fleece"),
    stock: 12,
  },
  {
    id: 3,
    name: "Nike Quần short Dri-FIT thể thao nam",
    price: 650000,
    category: "Quần short",
    image: img("Nike Quần short Dri-FIT thể thao nam"),
    stock: 30,
  },
  {
    id: 4,
    name: "Nike Áo khoác gió Windrunner",
    price: 2290000,
    category: "Áo khoác",
    image: img("Nike Áo khoác gió Windrunner"),
    stock: 8,
  },
  {
    id: 5,
    name: "Adidas Áo thun Essentials 3 sọc",
    price: 590000,
    category: "Áo thun",
    image: img("Adidas Áo thun Essentials 3 sọc"),
    stock: 40,
  },
  {
    id: 6,
    name: "Adidas Áo hoodie Essentials Fleece",
    price: 1350000,
    category: "Áo hoodie",
    image: img("Adidas Áo hoodie Essentials Fleece"),
    stock: 15,
  },
  {
    id: 7,
    name: "Adidas Quần dài thể thao Tiro 24",
    price: 1100000,
    category: "Quần dài",
    image: img("Adidas Quần dài thể thao Tiro 24"),
    stock: 20,
  },
  {
    id: 8,
    name: "Adidas Áo khoác Firebird Originals",
    price: 1990000,
    category: "Áo khoác",
    image: img("Adidas Áo khoác Firebird Originals"),
    stock: 0,
  },
  {
    id: 9,
    name: "Adidas Quần short Aeroready 3 sọc",
    price: 690000,
    category: "Quần short",
    image: img("Adidas Quần short Aeroready 3 sọc"),
    stock: 28,
  },
  {
    id: 10,
    name: "Puma Áo thun Essentials Logo",
    price: 490000,
    category: "Áo thun",
    image: img("Puma Áo thun Essentials Logo"),
    stock: 35,
  },
  {
    id: 11,
    name: "Puma Quần jogger Essentials Fleece",
    price: 990000,
    category: "Quần dài",
    image: img("Puma Quần jogger Essentials Fleece"),
    stock: 18,
  },
  {
    id: 12,
    name: "Puma Áo khoác thể thao Woven",
    price: 1290000,
    category: "Áo khoác",
    image: img("Puma Áo khoác thể thao Woven"),
    stock: 10,
  },
  {
    id: 13,
    name: "Converse Áo thun All Star Patch",
    price: 550000,
    category: "Áo thun",
    image: img("Converse Áo thun All Star Patch"),
    stock: 22,
  },
  {
    id: 14,
    name: "Converse Áo hoodie Chuck Patch",
    price: 1190000,
    category: "Áo hoodie",
    image: img("Converse Áo hoodie Chuck Patch"),
    stock: 14,
  },
  {
    id: 15,
    name: "Converse Quần short Go-To Fleece",
    price: 750000,
    category: "Quần short",
    image: img("Converse Quần short Go-To Fleece"),
    stock: 16,
  },
];