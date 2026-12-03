import { Link } from "react-router";
import { products } from "../data/products";
import { getCategories, groupByCategory } from "../utils/product";
import { formatPrice } from "../utils/format";


const BRANDS = [
  {
    name: "Nike",
    tagline: "Hiệu năng cho người vận động",
    desc: "Công nghệ Dri-FIT thấm hút mồ hôi, chất liệu nhẹ và thoáng, phù hợp chạy bộ, tập gym lẫn mặc hằng ngày.",
  },
  {
    name: "Adidas",
    tagline: "Biểu tượng 3 sọc",
    desc: "Từ dòng Essentials gọn gàng đến Tiro, Firebird mang hơi thở sân cỏ và phong cách retro đặc trưng.",
  },
  {
    name: "Puma",
    tagline: "Năng động, trẻ trung",
    desc: "Thiết kế logo nổi bật, form dáng thoải mái, mức giá dễ tiếp cận cho nhiều lứa tuổi.",
  },
  {
    name: "Converse",
    tagline: "Chất street style",
    desc: "Lấy cảm hứng từ All Star và Chuck Taylor, dễ phối đồ, hợp đi học, đi chơi và dạo phố.",
  },
];

const PROMISES = [
  { icon: "✅", title: "Hàng chính hãng", text: "Sản phẩm đến từ các thương hiệu thể thao uy tín, minh bạch nguồn gốc." },
  { icon: "🚚", title: "Miễn phí vận chuyển", text: "Áp dụng cho mọi đơn hàng từ 500.000 đ, giao nhanh toàn quốc." },
  { icon: "🔄", title: "Đổi trả trong 7 ngày", text: "Không vừa size hoặc không ưng ý? Đổi trả dễ dàng, không phức tạp." },
  { icon: "🛒", title: "Mua sắm tiện lợi", text: "Giỏ hàng được lưu lại, tải lại trang vẫn không mất sản phẩm đã chọn." },
];

const TECH = ["React 19", "TypeScript", "React Router", "Context API", "Vite", "CSS thuần"];

export default function AboutPage() {
  const categories = getCategories(products);
  const countByCategory = groupByCategory(products);
  const brands = new Set(products.map((p) => p.name.split(" ")[0]));
  const minPrice = Math.min(...products.map((p) => p.price));

  const stats = [
    { value: products.length, label: "Sản phẩm" },
    { value: brands.size, label: "Thương hiệu" },
    { value: categories.length, label: "Danh mục" },
    { value: formatPrice(minPrice), label: "Giá chỉ từ" },
  ];

  return (
    <div className="container about">
      {/* ---------- Hero ---------- */}
      <section className="about-hero">
        <span className="about-eyebrow">Về chúng tôi</span>
        <h1>
          Style<span>Shop</span>
        </h1>
        <p>
          Cửa hàng thời trang thể thao trực tuyến, nơi bạn tìm thấy áo thun, hoodie, áo khoác và quần
          từ những thương hiệu được yêu thích nhất, với mức giá hợp lý và trải nghiệm mua sắm gọn nhẹ.
        </p>
        <div className="about-hero-actions">
          <Link to="/" className="btn">
            Khám phá sản phẩm
          </Link>
        </div>
      </section>

      {/* ---------- Số liệu ---------- */}
      <section className="about-stats">
        {stats.map((s) => (
          <div key={s.label} className="about-stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      {/* ---------- Về website ---------- */}
      <section className="about-block about-split">
        <div>
          <h2 className="section-title">Về website</h2>
          <p>
            StyleShop được xây dựng với mục tiêu đơn giản: giúp bạn chọn đồ thể thao nhanh, rõ ràng và
            không bị rối mắt. Mỗi sản phẩm đều có hình ảnh, giá bán và tình trạng kho hiển thị ngay
            trên thẻ, để bạn quyết định chỉ trong vài giây.
          </p>
          <p>
            Bạn có thể tìm kiếm theo tên, lọc theo danh mục, giới hạn mức giá và sắp xếp từ thấp đến
            cao hoặc ngược lại. Khi đã ưng ý, chỉ cần thêm vào giỏ hàng và điều chỉnh số lượng ngay tại
            trang giỏ hàng.
          </p>
        </div>
        <ul className="about-checklist">
          <li>Tìm kiếm và lọc sản phẩm theo nhiều tiêu chí</li>
          <li>Trang chi tiết kèm gợi ý sản phẩm tương tự</li>
          <li>Giỏ hàng tự lưu, không mất khi tải lại trang</li>
          <li>Sản phẩm hết hàng được đánh dấu rõ ràng</li>
          <li>Giao diện hiển thị tốt trên máy tính và điện thoại</li>
        </ul>
      </section>

      {/* ---------- Cam kết ---------- */}
      <section className="about-block">
        <h2 className="section-title">Cam kết của chúng tôi</h2>
        <div className="about-grid about-grid-4">
          {PROMISES.map((p) => (
            <div key={p.title} className="about-card">
              <div className="about-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Thương hiệu ---------- */}
      <section className="about-block">
        <h2 className="section-title">Thương hiệu nổi bật</h2>
        <div className="about-grid about-grid-2">
          {BRANDS.map((b) => {
            const total = products.filter((p) => p.name.startsWith(b.name)).length;
            return (
              <div key={b.name} className="about-card about-brand">
                <div className="about-brand-head">
                  <h3>{b.name}</h3>
                  <small>{total} sản phẩm</small>
                </div>
                <p className="about-brand-tag">{b.tagline}</p>
                <p>{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- Danh mục ---------- */}
      <section className="about-block">
        <h2 className="section-title">Danh mục sản phẩm</h2>
        <div className="about-cats">
          {categories.map((c) => (
            <Link key={c} to={`/category/${encodeURIComponent(c)}`} className="about-cat">
              <span>{c}</span>
              <small>{countByCategory[c]} sản phẩm</small>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Công nghệ ---------- */}
      <section className="about-block about-tech">
        <h2 className="section-title">Công nghệ sử dụng</h2>
        <p>
          Đây là ứng dụng mẫu của môn Công nghệ lập trình hiện đại, được xây dựng bằng các công nghệ
          web hiện đại:
        </p>
        <div className="about-tags">
          {TECH.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>

      {/* ---------- Kêu gọi hành động ---------- */}
      <section className="about-cta">
        <div>
          <h2>Sẵn sàng làm mới tủ đồ của bạn?</h2>
          <p>Xem toàn bộ sản phẩm và tìm món đồ phù hợp với phong cách của bạn.</p>
        </div>
        <Link to="/" className="btn about-cta-btn">
          Mua sắm ngay
        </Link>
      </section>
    </div>
  );
}