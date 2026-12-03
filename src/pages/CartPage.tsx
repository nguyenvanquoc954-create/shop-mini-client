import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";
import type { CartItem } from "../utils/cart";

/* ---------- Cấu hình cửa hàng ---------- */
const FREE_SHIP_MIN = 500000; // Miễn phí vận chuyển từ mức này
const SHIP_FEE = 30000;

type Voucher = { label: string; type: "percent" | "ship"; value: number };

// Mã giảm giá mẫu để thử nghiệm
const VOUCHERS: Record<string, Voucher> = {
  STYLE10: { label: "Giảm 10% giá trị đơn hàng", type: "percent", value: 10 },
  FREESHIP: { label: "Miễn phí vận chuyển", type: "ship", value: 0 },
};

type Step = "cart" | "checkout" | "done";
type Payment = "cod" | "bank" | "wallet";

const PAYMENTS: { id: Payment; icon: string; title: string; desc: string }[] = [
  { id: "cod", icon: "💵", title: "Thanh toán khi nhận hàng (COD)", desc: "Kiểm tra hàng rồi mới thanh toán cho shipper." },
  { id: "bank", icon: "🏦", title: "Chuyển khoản ngân hàng", desc: "Chuyển khoản theo thông tin hiển thị sau khi đặt hàng." },
  { id: "wallet", icon: "📱", title: "Ví điện tử (MoMo / ZaloPay)", desc: "Quét mã QR để thanh toán nhanh chóng." },
];

type Form = {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  note: string;
};
type Errors = Partial<Record<keyof Form, string>>;

const EMPTY_FORM: Form = { fullName: "", phone: "", email: "", city: "", address: "", note: "" };

type Order = {
  code: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  form: Form;
  payment: Payment;
};

function validate(f: Form): Errors {
  const e: Errors = {};
  if (!f.fullName.trim()) e.fullName = "Vui lòng nhập họ và tên";
  if (!/^(0|\+84)\d{9}$/.test(f.phone.replace(/\s/g, ""))) e.phone = "Số điện thoại không hợp lệ (VD: 0912345678)";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Email không hợp lệ";
  if (!f.city.trim()) e.city = "Vui lòng nhập tỉnh / thành phố";
  if (!f.address.trim()) e.address = "Vui lòng nhập địa chỉ nhận hàng";
  return e;
}

export default function CartPage() {
  const { items, total: subtotal, changeQuantity, remove, clear } = useCart();

  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [payment, setPayment] = useState<Payment>("cod");
  const [order, setOrder] = useState<Order | null>(null);

  const [voucherInput, setVoucherInput] = useState("");
  const [voucherCode, setVoucherCode] = useState("");
  const [voucherMsg, setVoucherMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Cuộn lên đầu trang mỗi khi đổi bước
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const voucher = voucherCode ? VOUCHERS[voucherCode] : undefined;
  const discount = voucher?.type === "percent" ? Math.round((subtotal * voucher.value) / 100) : 0;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIP_MIN || voucher?.type === "ship" ? 0 : SHIP_FEE;
  const grandTotal = subtotal - discount + shipping;
  const missingForFreeShip = Math.max(0, FREE_SHIP_MIN - subtotal);
  const shipProgress = Math.min(100, Math.round((subtotal / FREE_SHIP_MIN) * 100));

  const applyVoucher = () => {
    const code = voucherInput.trim().toUpperCase();
    if (!code) return;
    if (VOUCHERS[code]) {
      setVoucherCode(code);
      setVoucherMsg({ ok: true, text: `Đã áp dụng: ${VOUCHERS[code].label}` });
    } else {
      setVoucherCode("");
      setVoucherMsg({ ok: false, text: "Mã giảm giá không hợp lệ hoặc đã hết hạn" });
    }
  };

  const removeVoucher = () => {
    setVoucherCode("");
    setVoucherInput("");
    setVoucherMsg(null);
  };

  const setField = (key: keyof Form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const placeOrder = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setOrder({
      code: "SS" + Date.now().toString().slice(-8),
      items,
      subtotal,
      discount,
      shipping,
      total: grandTotal,
      form,
      payment,
    });
    clear();
    setStep("done");
  };

  /* ================= BƯỚC 3: ĐẶT HÀNG THÀNH CÔNG ================= */
  if (step === "done" && order) {
    return (
      <div className="container cartpg">
        <Stepper step="done" />
        <div className="cartpg-done">
          <div className="cartpg-done-icon">✓</div>
          <h2>Đặt hàng thành công!</h2>
          <p>
            Cảm ơn <strong>{order.form.fullName}</strong>. Chúng tôi đã nhận đơn hàng và sẽ liên hệ
            xác nhận qua số <strong>{order.form.phone}</strong> trong thời gian sớm nhất.
          </p>
          <div className="cartpg-order-code">
            Mã đơn hàng <strong>{order.code}</strong>
          </div>

          <div className="cartpg-done-grid">
            <div className="cartpg-box">
              <h3>Thông tin giao hàng</h3>
              <p>{order.form.fullName}</p>
              <p>{order.form.phone}</p>
              <p>{order.form.email}</p>
              <p>
                {order.form.address}, {order.form.city}
              </p>
              {order.form.note && <p className="cartpg-muted">Ghi chú: {order.form.note}</p>}
            </div>

            <div className="cartpg-box">
              <h3>Thanh toán</h3>
              <p>{PAYMENTS.find((p) => p.id === order.payment)?.title}</p>
              {order.payment === "bank" && (
                <div className="cartpg-bank">
                  <p>Ngân hàng: Vietcombank</p>
                  <p>Số tài khoản: 0123 456 789</p>
                  <p>Chủ tài khoản: CÔNG TY STYLESHOP</p>
                  <p>
                    Nội dung: <strong>{order.code}</strong>
                  </p>
                  <small>(Thông tin minh họa cho bài thực hành)</small>
                </div>
              )}
              {order.payment === "wallet" && (
                <p className="cartpg-muted">Mã QR thanh toán sẽ được gửi qua tin nhắn / email của bạn.</p>
              )}
              {order.payment === "cod" && (
                <p className="cartpg-muted">Bạn sẽ thanh toán {formatPrice(order.total)} khi nhận hàng.</p>
              )}
            </div>
          </div>

          <div className="cartpg-box cartpg-done-items">
            <h3>Sản phẩm đã đặt</h3>
            {order.items.map(({ product, quantity }) => (
              <div key={product.id} className="cartpg-mini">
                <img src={product.image} alt={product.name} />
                <div>
                  <span className="cartpg-mini-name">{product.name}</span>
                  <small>Số lượng: {quantity}</small>
                </div>
                <strong>{formatPrice(product.price * quantity)}</strong>
              </div>
            ))}
            <Totals subtotal={order.subtotal} discount={order.discount} shipping={order.shipping} total={order.total} />
          </div>

          <Link to="/" className="btn cartpg-btn-lg">
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  /* ================= GIỎ HÀNG TRỐNG ================= */
  if (items.length === 0) {
    return (
      <div className="container cartpg">
        <div className="cartpg-empty">
          <div className="cartpg-empty-icon">🛒</div>
          <h2>Giỏ hàng của bạn đang trống</h2>
          <p>Hãy chọn cho mình vài món đồ ưng ý nhé!</p>
          <Link to="/" className="btn cartpg-btn-lg">
            Bắt đầu mua sắm
          </Link>
        </div>
      </div>
    );
  }

  /* ================= BƯỚC 2: THANH TOÁN ================= */
  if (step === "checkout") {
    return (
      <div className="container cartpg">
        <Stepper step="checkout" />
        <form className="cartpg-layout" onSubmit={placeOrder} noValidate>
          <div className="cartpg-main">
            <button type="button" className="cartpg-back" onClick={() => setStep("cart")}>
              ← Quay lại giỏ hàng
            </button>

            <section className="cartpg-box">
              <h3>1. Thông tin nhận hàng</h3>
              <div className="cartpg-fields">
                <Field label="Họ và tên" error={errors.fullName}>
                  <input
                    value={form.fullName}
                    onChange={(e) => setField("fullName", e.target.value)}
                    placeholder="Nguyễn Văn A"
                    autoComplete="name"
                  />
                </Field>
                <Field label="Số điện thoại" error={errors.phone}>
                  <input
                    value={form.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    placeholder="0912 345 678"
                    inputMode="tel"
                    autoComplete="tel"
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    placeholder="email@example.com"
                    inputMode="email"
                    autoComplete="email"
                  />
                </Field>
                <Field label="Tỉnh / Thành phố" error={errors.city}>
                  <input
                    value={form.city}
                    onChange={(e) => setField("city", e.target.value)}
                    placeholder="TP. Hồ Chí Minh"
                    autoComplete="address-level1"
                  />
                </Field>
                <Field label="Địa chỉ nhận hàng" error={errors.address} full>
                  <input
                    value={form.address}
                    onChange={(e) => setField("address", e.target.value)}
                    placeholder="Số nhà, tên đường, phường / xã, quận / huyện"
                    autoComplete="street-address"
                  />
                </Field>
                <Field label="Ghi chú cho đơn hàng (không bắt buộc)" full>
                  <textarea
                    rows={3}
                    value={form.note}
                    onChange={(e) => setField("note", e.target.value)}
                    placeholder="Ví dụ: giao giờ hành chính, gọi trước khi giao..."
                  />
                </Field>
              </div>
            </section>

            <section className="cartpg-box">
              <h3>2. Phương thức thanh toán</h3>
              <div className="cartpg-pay">
                {PAYMENTS.map((p) => (
                  <label key={p.id} className={`cartpg-pay-item${payment === p.id ? " active" : ""}`}>
                    <input
                      type="radio"
                      name="payment"
                      value={p.id}
                      checked={payment === p.id}
                      onChange={() => setPayment(p.id)}
                    />
                    <span className="cartpg-pay-icon">{p.icon}</span>
                    <span>
                      <strong>{p.title}</strong>
                      <small>{p.desc}</small>
                    </span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <aside className="cartpg-side">
            <div className="cartpg-box cartpg-sticky">
              <h3>Đơn hàng ({items.length} sản phẩm)</h3>
              <div className="cartpg-mini-list">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="cartpg-mini">
                    <div className="cartpg-mini-img">
                      <img src={product.image} alt={product.name} />
                      <span>{quantity}</span>
                    </div>
                    <span className="cartpg-mini-name">{product.name}</span>
                    <strong>{formatPrice(product.price * quantity)}</strong>
                  </div>
                ))}
              </div>
              <Totals subtotal={subtotal} discount={discount} shipping={shipping} total={grandTotal} />
              <button type="submit" className="btn cartpg-btn-lg cartpg-block">
                Đặt hàng · {formatPrice(grandTotal)}
              </button>
              <p className="cartpg-terms">
                Bằng việc đặt hàng, bạn đồng ý với điều khoản mua hàng và chính sách đổi trả 7 ngày của StyleShop.
              </p>
            </div>
          </aside>
        </form>
      </div>
    );
  }

  /* ================= BƯỚC 1: GIỎ HÀNG ================= */
  return (
    <div className="container cartpg">
      <Stepper step="cart" />
      <div className="cartpg-layout">
        <div className="cartpg-main">
          <div className="cartpg-head">
            <h2 className="section-title">
              Giỏ hàng <small>({items.length} sản phẩm)</small>
            </h2>
            <button className="link-btn" onClick={clear}>
              Xóa tất cả
            </button>
          </div>

          <div className="cartpg-items">
            {items.map(({ product, quantity }) => (
              <article key={product.id} className="cartpg-item">
                <Link to={`/products/${product.id}`} className="cartpg-item-img">
                  <img src={product.image} alt={product.name} />
                </Link>

                <div className="cartpg-item-info">
                  <span className="product-category">{product.category}</span>
                  <Link to={`/products/${product.id}`} className="cartpg-item-name">
                    {product.name}
                  </Link>
                  <span className="cartpg-item-price">{formatPrice(product.price)}</span>
                  {product.stock <= 5 && <small className="cartpg-low">Chỉ còn {product.stock} sản phẩm</small>}
                </div>

                <div className="qty cartpg-qty">
                  <button onClick={() => changeQuantity(product.id, quantity - 1)} aria-label="Giảm số lượng">
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => changeQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stock}
                    aria-label="Tăng số lượng"
                  >
                    +
                  </button>
                </div>

                <div className="cartpg-item-total">
                  <strong>{formatPrice(product.price * quantity)}</strong>
                  <button className="link-btn" onClick={() => remove(product.id)}>
                    Xóa
                  </button>
                </div>
              </article>
            ))}
          </div>

          <Link to="/" className="cartpg-back">
            ← Tiếp tục mua sắm
          </Link>
        </div>

        <aside className="cartpg-side">
          <div className="cartpg-box cartpg-sticky">
            <h3>Tóm tắt đơn hàng</h3>

            <div className="cartpg-ship">
              {missingForFreeShip > 0 && voucher?.type !== "ship" ? (
                <p>
                  Mua thêm <strong>{formatPrice(missingForFreeShip)}</strong> để được <strong>miễn phí vận chuyển</strong>
                </p>
              ) : (
                <p className="ok">🎉 Đơn hàng của bạn được miễn phí vận chuyển</p>
              )}
              <div className="cartpg-bar">
                <span style={{ width: `${voucher?.type === "ship" ? 100 : shipProgress}%` }} />
              </div>
            </div>

            <div className="cartpg-voucher">
              <label htmlFor="voucher">Mã giảm giá</label>
              <div className="cartpg-voucher-row">
                <input
                  id="voucher"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && applyVoucher()}
                  placeholder="Thử: STYLE10 hoặc FREESHIP"
                />
                <button type="button" onClick={applyVoucher}>
                  Áp dụng
                </button>
              </div>
              {voucherMsg && (
                <p className={`cartpg-voucher-msg ${voucherMsg.ok ? "ok" : "bad"}`}>
                  {voucherMsg.text}
                  {voucherMsg.ok && (
                    <button type="button" className="link-btn" onClick={removeVoucher}>
                      Bỏ mã
                    </button>
                  )}
                </p>
              )}
            </div>

            <Totals subtotal={subtotal} discount={discount} shipping={shipping} total={grandTotal} />

            <button className="btn cartpg-btn-lg cartpg-block" onClick={() => setStep("checkout")}>
              Tiến hành thanh toán
            </button>

            <ul className="cartpg-trust">
              <li>✅ Hàng chính hãng 100%</li>
              <li>🔄 Đổi trả trong 7 ngày</li>
              <li>🔒 Thanh toán an toàn, bảo mật</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ---------- Thanh các bước ---------- */
function Stepper({ step }: { step: Step }) {
  const steps: { id: Step; label: string }[] = [
    { id: "cart", label: "Giỏ hàng" },
    { id: "checkout", label: "Thanh toán" },
    { id: "done", label: "Hoàn tất" },
  ];
  const current = steps.findIndex((s) => s.id === step);
  return (
    <ol className="cartpg-steps">
      {steps.map((s, i) => (
        <li key={s.id} className={i < current ? "done" : i === current ? "active" : ""}>
          <span>{i < current ? "✓" : i + 1}</span>
          {s.label}
        </li>
      ))}
    </ol>
  );
}

/* ---------- Bảng tạm tính / tổng cộng ---------- */
function Totals(props: { subtotal: number; discount: number; shipping: number; total: number }) {
  return (
    <div className="cartpg-totals">
      <div>
        <span>Tạm tính</span>
        <span>{formatPrice(props.subtotal)}</span>
      </div>
      {props.discount > 0 && (
        <div className="discount">
          <span>Giảm giá</span>
          <span>− {formatPrice(props.discount)}</span>
        </div>
      )}
      <div>
        <span>Phí vận chuyển</span>
        <span>{props.shipping === 0 ? "Miễn phí" : formatPrice(props.shipping)}</span>
      </div>
      <div className="grand">
        <span>Tổng cộng</span>
        <strong>{formatPrice(props.total)}</strong>
      </div>
    </div>
  );
}

/* ---------- Ô nhập liệu có nhãn + báo lỗi ---------- */
function Field(props: { label: string; error?: string; full?: boolean; children: ReactNode }) {
  return (
    <label className={`cartpg-field${props.full ? " full" : ""}${props.error ? " has-error" : ""}`}>
      <span>{props.label}</span>
      {props.children}
      {props.error && <small>{props.error}</small>}
    </label>
  );
}