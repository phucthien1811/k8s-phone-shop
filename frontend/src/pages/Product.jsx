import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Button, Descriptions, InputNumber, Skeleton, Space, Tag, message } from 'antd';
import { CheckCircleFilled, ShoppingCartOutlined } from '@ant-design/icons';
import PhoneImage from '../components/PhoneImage';
import { api, vnd } from '../api';
import { useCart } from '../cart';

export default function Product() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const { add } = useCart();

  useEffect(() => { setP(null); api(`/products/${id}`).then(setP).catch((e) => setError(e.message)); }, [id]);

  if (error) return <Alert type="error" showIcon message={error} style={{ marginTop: 20 }} />;
  if (!p) return <div className="section" style={{ marginTop: 20 }}><Skeleton active avatar={{ size: 200, shape: 'square' }} paragraph={{ rows: 8 }} /></div>;

  const specs = typeof p.specs === 'string' ? JSON.parse(p.specs) : p.specs || {};
  const onSale = p.sale_price != null;
  const percent = onSale ? Math.round((1 - p.sale_price / p.price) * 100) : 0;

  return (
    <>
      <div className="crumb"><Link to="/">Trang chủ</Link> / <Link to={`/?brand=${encodeURIComponent(p.brand)}`}>{p.brand}</Link> / {p.name}</div>
      <div className="section">
        <div className="pdetail">
          <div className="gallery"><PhoneImage color={p.color} brand={p.brand} height={360} /></div>
          <div>
            <Space size={6}>
              <Tag color="default">{p.brand}</Tag>
              {p.flash_sale ? <Tag color="volcano">Flash Sale</Tag> : null}
              {p.stock > 0 ? <Tag color="green">Còn hàng</Tag> : <Tag color="red">Hết hàng</Tag>}
            </Space>
            <h1>{p.name}</h1>
            <div className="price-box">
              <span className="price">{vnd(p.sale_price ?? p.price)}</span>
              {onSale && <><span className="old">{vnd(p.price)}</span> <Tag color="red" style={{ marginLeft: 8 }}>-{percent}%</Tag></>}
            </div>
            <p style={{ color: '#3b4356', lineHeight: 1.65 }}>{p.description}</p>
            <Space style={{ margin: '4px 0 8px' }}>
              <InputNumber size="large" min={1} max={Math.max(1, p.stock)} value={qty} onChange={(v) => setQty(v || 1)} />
              <Button type="primary" size="large" icon={<ShoppingCartOutlined />} disabled={p.stock <= 0}
                onClick={() => { add(p, qty); message.success('Đã thêm vào giỏ hàng'); }}>
                Thêm vào giỏ
              </Button>
            </Space>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>Còn {p.stock} sản phẩm trong kho</div>
            <ul className="benefits">
              <li><CheckCircleFilled />Bảo hành chính hãng 12 tháng</li>
              <li><CheckCircleFilled />Đổi mới trong 30 ngày nếu có lỗi từ nhà sản xuất</li>
              <li><CheckCircleFilled />Giao nhanh 2 giờ, kiểm tra hàng trước khi thanh toán</li>
            </ul>
          </div>
        </div>
      </div>
      {Object.keys(specs).length > 0 && (
        <div className="section">
          <div className="section-head"><h2>Thông số kỹ thuật</h2></div>
          <Descriptions bordered column={{ xs: 1, md: 2 }} size="middle"
            items={Object.entries(specs).map(([k, v]) => ({ key: k, label: k, children: v }))} />
        </div>
      )}
    </>
  );
}
