import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

const products = [
  { id: 1, name: "무선 이어폰", price: 89000, desc: "고음질 블루투스 이어폰", emoji: "🎧" },
  { id: 2, name: "스마트워치", price: 199000, desc: "심박수 측정 스마트워치", emoji: "⌚" },
  { id: 3, name: "기계식 키보드", price: 129000, desc: "청축 게이밍 키보드", emoji: "⌨️" },
  { id: 4, name: "웹캠", price: 79000, desc: "1080p HD 웹캠", emoji: "📷" },
  { id: 5, name: "마우스패드", price: 29000, desc: "대형 게이밍 마우스패드", emoji: "🖱️" },
  { id: 6, name: "USB 허브", price: 45000, desc: "7포트 USB 3.0 허브", emoji: "🔌" },
];

function Home() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>🛒 TechShop</h1>
      <p style={{ color: "#666", fontSize: "1.2rem", marginBottom: "30px" }}>최고의 전자기기를 최저가로!</p>
      <button
        onClick={() => navigate("/products")}
        style={{ padding: "14px 36px", fontSize: "1.1rem", background: "#4f46e5", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}
      >
        쇼핑 시작하기
      </button>
    </div>
  );
}

function Products() {
  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ marginBottom: "24px" }}>📦 상품 목록</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {products.map(p => (
          <div key={p.id} style={{ border: "1px solid #e5e7eb", borderRadius: "12px", padding: "24px", textAlign: "center" }}>
            <div style={{ fontSize: "3rem" }}>{p.emoji}</div>
            <h3 style={{ margin: "12px 0 6px" }}>{p.name}</h3>
            <p style={{ color: "#666", marginBottom: "12px" }}>{p.desc}</p>
            <p style={{ color: "#4f46e5", fontWeight: "bold", fontSize: "1.1rem", marginBottom: "16px" }}>
              {p.price.toLocaleString()}원
            </p>
            <Link
              to={`/products/${p.id}`}
              style={{ padding: "8px 20px", background: "#4f46e5", color: "white", borderRadius: "6px", textDecoration: "none" }}
            >
              상세보기
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <h2 style={{ padding: "30px" }}>상품을 찾을 수 없습니다.</h2>;

  return (
    <div style={{ padding: "40px", maxWidth: "500px", margin: "0 auto", textAlign: "center" }}>
      <div style={{ fontSize: "5rem" }}>{product.emoji}</div>
      <h2 style={{ margin: "20px 0 10px" }}>{product.name}</h2>
      <p style={{ color: "#666", marginBottom: "16px" }}>{product.desc}</p>
      <p style={{ color: "#4f46e5", fontWeight: "bold", fontSize: "1.5rem", marginBottom: "30px" }}>
        {product.price.toLocaleString()}원
      </p>
      <button
        style={{ padding: "12px 30px", background: "#4f46e5", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "1rem", marginRight: "10px" }}
      >
        장바구니 담기
      </button>
      <button
        onClick={() => navigate("/products")}
        style={{ padding: "12px 30px", background: "#e5e7eb", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "1rem" }}
      >
        목록으로
      </button>
    </div>
  );
}

function Cart() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>🛒 장바구니</h2>
      <p style={{ color: "#666", marginTop: "20px" }}>담긴 상품이 없습니다.</p>
    </div>
  );
}

function Navbar() {
  return (
    <nav style={{ background: "#4f46e5", padding: "14px 30px", display: "flex", gap: "20px", alignItems: "center" }}>
      <span style={{ color: "white", fontWeight: "bold", fontSize: "1.2rem", marginRight: "auto" }}>🛒 TechShop</span>
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>홈</Link>
      <Link to="/products" style={{ color: "white", textDecoration: "none" }}>상품목록</Link>
      <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>장바구니</Link>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}