import { useEffect, useState } from 'react';
import { Badge } from 'antd';
import {
  CustomerServiceOutlined, DashboardOutlined, SafetyCertificateOutlined, SearchOutlined,
  ShoppingCartOutlined, SyncOutlined, ThunderboltOutlined,
} from '@ant-design/icons';
import { Link, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Home from './pages/Home';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Admin from './pages/Admin';
import { api, lastServedBy, onServedBy } from './api';
import { useCart } from './cart';

export function Logo() {
  return (
    <Link to="/" className="logo">
      <span className="logo-mark">3AM</span>
      <span className="logo-text">3AM Store<small>Điện thoại chính hãng</small></span>
    </Link>
  );
}

function SearchBox() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  useEffect(() => setQ(params.get('q') || ''), [params]);
  const submit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (q.trim()) next.set('q', q.trim());
    navigate(`/?${next}`);
  };
  return (
    <form className="search" onSubmit={submit}>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Bạn muốn tìm điện thoại nào hôm nay?" aria-label="Tìm kiếm" />
      <button type="submit" aria-label="Tìm"><SearchOutlined /></button>
    </form>
  );
}

function BrandBar() {
  const [brands, setBrands] = useState([]);
  const [params] = useSearchParams();
  const location = useLocation();
  const current = location.pathname === '/' && !params.get('q') ? params.get('brand') || '' : null;
  useEffect(() => { api('/brands').then(setBrands).catch(() => {}); }, []);
  return (
    <nav className="catbar">
      <div className="container">
        <Link to="/" className={current === '' ? 'active' : ''}>Tất cả</Link>
        {brands.map((b) => (
          <Link key={b} to={`/?brand=${encodeURIComponent(b)}`} className={current === b ? 'active' : ''}>{b}</Link>
        ))}
      </div>
    </nav>
  );
}

export default function App() {
  const { count } = useCart();
  const location = useLocation();
  const [served, setServed] = useState(lastServedBy);
  const [version, setVersion] = useState('');

  useEffect(() => onServedBy(setServed), []);
  useEffect(() => { api('/info').then((i) => setVersion(i.version)).catch(() => {}); }, [location.pathname]);
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  const at = (p) => location.pathname.startsWith(p);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="perks">
            <span><ThunderboltOutlined /> Giao nhanh 2 giờ nội thành</span>
            <span><SafetyCertificateOutlined /> Hàng chính hãng 100%</span>
            <span><SyncOutlined /> Đổi trả miễn phí 30 ngày</span>
          </div>
          <span><CustomerServiceOutlined /> Mở cửa 24/7 – kể cả lúc 3 giờ sáng</span>
        </div>
      </div>

      <header className="header">
        <div className="container">
          <Logo />
          <SearchBox />
          <div className="nav-actions">
            <Link to="/admin" className={`nav-btn ${at('/admin') ? 'active' : ''}`}>
              <DashboardOutlined />
              <div><b>Hậu trường K8s</b><small>Theo dõi cụm</small></div>
            </Link>
            <Link to="/cart" className={`nav-btn ${at('/cart') ? 'active' : ''}`}>
              <Badge count={count} size="small" offset={[2, 2]}><ShoppingCartOutlined style={{ color: '#fff', fontSize: 24 }} /></Badge>
              <div><b>Giỏ hàng</b><small>{count} sản phẩm</small></div>
            </Link>
          </div>
        </div>
      </header>
      <BrandBar />

      <main className="container page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container cols">
          <div className="about">
            <Logo />
            <p>Cửa hàng điện thoại trực tuyến chạy trên cụm Kubernetes – tự co giãn khi đông khách, tự phục hồi khi có sự cố.</p>
          </div>
          <div>
            <h4>Hỗ trợ khách hàng</h4>
            <ul><li>Hướng dẫn mua hàng</li><li>Tra cứu đơn hàng</li><li>Chính sách bảo hành</li><li>Đổi trả trong 30 ngày</li></ul>
          </div>
          <div>
            <h4>Về 3AM Store</h4>
            <ul><li>Giới thiệu</li><li>Flash Sale mỗi ngày</li><li>Trả góp 0%</li><li><Link to="/admin">Hậu trường K8s</Link></li></ul>
          </div>
          <div>
            <h4>Công nghệ</h4>
            <ul><li>React · Ant Design · Nginx</li><li>Node.js Express</li><li>MySQL 8 (StatefulSet)</li><li>Kubernetes trên Azure</li></ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <span>© 2026 3AM Store · Đồ án Hệ thống mã nguồn mở – Nguyễn Trần Phúc Thiên · Mã nguồn MIT</span>
            <span className="sysinfo" title="Pod backend đã trả lời request gần nhất">
              <i className="dot" />
              pod <b>{served?.pod || '…'}</b> · node <b>{served?.node || '…'}</b> · <b>{version || '…'}</b>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
