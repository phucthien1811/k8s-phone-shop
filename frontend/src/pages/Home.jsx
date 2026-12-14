import { useEffect, useState } from 'react';
import { Alert, Button, Empty, Segmented, Skeleton } from 'antd';
import {
  CreditCardOutlined, FireFilled, GiftOutlined, RocketOutlined, SafetyCertificateOutlined, SyncOutlined,
} from '@ant-design/icons';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import PhoneImage from '../components/PhoneImage';
import { api } from '../api';

function useCountdown(endsAt) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, new Date(endsAt || 0).getTime() - now);
  const s = Math.floor(left / 1000);
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0'));
}

function Countdown({ endsAt }) {
  const [h, m, s] = useCountdown(endsAt);
  return <div className="countdown">Kết thúc sau <b>{h}</b>:<b>{m}</b>:<b>{s}</b></div>;
}

const SORTS = { 'Nổi bật': null, 'Giá thấp': (a, b) => (a.sale_price ?? a.price) - (b.sale_price ?? b.price), 'Giá cao': (a, b) => (b.sale_price ?? b.price) - (a.sale_price ?? a.price) };

export default function Home() {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const brand = params.get('brand') || '';
  const [flash, setFlash] = useState(null);
  const [products, setProducts] = useState(null);
  const [sort, setSort] = useState('Nổi bật');
  const [error, setError] = useState('');

  useEffect(() => { api('/flash-sale').then(setFlash).catch((e) => setError(e.message)); }, []);
  useEffect(() => {
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    if (brand) p.set('brand', brand);
    setProducts(null);
    api(`/products?${p}`).then(setProducts).catch((e) => setError(e.message));
  }, [q, brand]);

  const filtered = !!(q || brand);
  const list = products && SORTS[sort] ? [...products].sort(SORTS[sort]) : products;
  const scrollToFlash = () => document.getElementById('flash')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <>
      {error && <Alert type="error" showIcon message={error} style={{ marginTop: 16 }} />}

      {!filtered && (
        <>
          <section className="hero">
            <div className="hero-main">
              <span className="eyebrow">FLASH SALE · SỐ LƯỢNG CÓ HẠN</span>
              <h1>Săn điện thoại xịn <em>giảm đến 50%</em></h1>
              <p>iPhone, Galaxy, Xiaomi, OPPO… chính hãng, bảo hành 12 tháng, giao nhanh trong 2 giờ.</p>
              <Button type="primary" size="large" onClick={scrollToFlash} icon={<FireFilled />}>Mua ngay</Button>
              <div className="hero-phones">
                <PhoneImage color="#e8e3d8" brand="" height={170} />
                <PhoneImage color="#ff7a3d" brand="" height={215} />
                <PhoneImage color="#5b6b8c" brand="" height={170} />
              </div>
            </div>
            <div className="hero-side">
              <div className="promo a"><h3>Trả góp 0%</h3><p>Duyệt nhanh 5 phút, không cần trả trước</p></div>
              <div className="promo b"><h3>Thu cũ đổi mới</h3><p>Trợ giá đến 2 triệu khi lên đời máy mới</p></div>
            </div>
          </section>

          <div className="perks-row">
            <div className="perk"><SafetyCertificateOutlined /><div><b>Chính hãng 100%</b><span>Hoàn tiền nếu phát hiện hàng giả</span></div></div>
            <div className="perk"><RocketOutlined /><div><b>Giao nhanh 2 giờ</b><span>Miễn phí cho đơn từ 300.000 ₫</span></div></div>
            <div className="perk"><SyncOutlined /><div><b>Đổi trả 30 ngày</b><span>Lỗi là đổi, không cần lý do</span></div></div>
            <div className="perk"><CreditCardOutlined /><div><b>Thanh toán linh hoạt</b><span>Tiền mặt, thẻ, ví điện tử</span></div></div>
          </div>

          <section className="section flash" id="flash">
            <div className="section-head">
              <h2><FireFilled /> FLASH SALE</h2>
              {flash && <Countdown endsAt={flash.endsAt} />}
            </div>
            {!flash ? <Skeleton active /> : (
              <div className="grid">
                {flash.products.map((p) => <ProductCard key={p.id} p={p} flash />)}
              </div>
            )}
          </section>
        </>
      )}

      <section className="section" style={filtered ? { marginTop: 20 } : undefined}>
        <div className="section-head">
          <h2>
            {q ? `Kết quả cho “${q}”` : brand ? `Điện thoại ${brand}` : <><GiftOutlined style={{ color: 'var(--brand)' }} /> Điện thoại nổi bật</>}
          </h2>
          <Segmented options={Object.keys(SORTS)} value={sort} onChange={setSort} />
        </div>
        {!list ? <Skeleton active paragraph={{ rows: 6 }} /> :
          list.length === 0 ? <Empty description="Không tìm thấy sản phẩm phù hợp" /> : (
            <div className="grid">
              {list.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
      </section>
    </>
  );
}
