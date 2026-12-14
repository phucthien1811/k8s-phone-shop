import { Button, message } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import PhoneImage from './PhoneImage';
import { useCart } from '../cart';
import { vnd } from '../api';

export default function ProductCard({ p, flash = false }) {
  const { add } = useCart();
  const onSale = p.sale_price != null;
  const percent = onSale ? Math.round((1 - p.sale_price / p.price) * 100) : 0;
  const soldOut = p.stock <= 0;

  return (
    <div className="pcard">
      {onSale && <span className="badge-off">-{percent}%</span>}
      <span className="badge-brand">{p.brand}</span>
      <Link to={`/product/${p.id}`} className="thumb"><PhoneImage color={p.color} brand={p.brand} height={170} /></Link>
      <Link to={`/product/${p.id}`} className="name">{p.name}</Link>
      <div>
        <span className="price">{vnd(p.sale_price ?? p.price)}</span>
        {onSale && <span className="old">{vnd(p.price)}</span>}
      </div>
      {flash ? (
        <div className="stockbar">
          <i style={{ width: `${Math.max(8, Math.min(100, p.stock / 5))}%` }} />
          <span>{soldOut ? 'Đã bán hết' : `Còn ${p.stock} suất`}</span>
        </div>
      ) : (
        <div className="stock">{soldOut ? 'Tạm hết hàng' : `Còn ${p.stock} sản phẩm`}</div>
      )}
      <Button
        className="buy" type={flash ? 'primary' : 'default'} block icon={<ShoppingCartOutlined />} disabled={soldOut}
        onClick={() => { add(p); message.success(`Đã thêm ${p.name} vào giỏ`); }}
      >
        {soldOut ? 'Hết hàng' : 'Thêm vào giỏ'}
      </Button>
    </div>
  );
}
