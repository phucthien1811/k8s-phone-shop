import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Empty, Form, Input, InputNumber, Result } from 'antd';
import { DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';
import PhoneImage from '../components/PhoneImage';
import { api, vnd } from '../api';
import { useCart } from '../cart';

export default function Cart() {
  const { items, setQty, remove, clear, total, count } = useCart();
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(null);

  const placeOrder = async (customer) => {
    setPlacing(true); setError('');
    try {
      const r = await api('/orders', {
        method: 'POST',
        body: { customer, items: items.map((i) => ({ productId: i.id, quantity: i.quantity })) },
      });
      setDone(r); clear();
    } catch (e) { setError(e.message); }
    setPlacing(false);
  };

  if (done) {
    return (
      <div className="section" style={{ marginTop: 20 }}>
        <Result status="success" title={`Đặt hàng thành công! Mã đơn #${done.orderId}`}
          subTitle={<>Tổng tiền <b>{vnd(done.total)}</b>. Đơn được xử lý bởi Pod <b>{done.servedBy}</b> trên node <b>{done.node}</b>.</>}
          extra={<Link to="/"><Button type="primary" size="large">Tiếp tục mua sắm</Button></Link>} />
      </div>
    );
  }
  if (!items.length) {
    return (
      <div className="section" style={{ marginTop: 20, padding: 48 }}>
        <Empty image={<ShoppingOutlined style={{ fontSize: 64, color: '#c3c8d2' }} />} description="Giỏ hàng của bạn đang trống">
          <Link to="/"><Button type="primary" size="large">Mua sắm ngay</Button></Link>
        </Empty>
      </div>
    );
  }

  return (
    <>
      <div className="crumb"><Link to="/">Trang chủ</Link> / Giỏ hàng</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,3fr) minmax(300px,2fr)', gap: 20 }} className="cart-layout">
        <div className="section">
          <div className="section-head"><h2>Giỏ hàng ({count})</h2></div>
          {items.map((i) => (
            <div key={i.id} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '14px 0', borderTop: '1px solid var(--line)' }}>
              <div style={{ width: 72, background: '#f3f4f7', borderRadius: 10 }}><PhoneImage color={i.color} brand="" height={80} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <Link to={`/product/${i.id}`} style={{ fontWeight: 600 }}>{i.name}</Link>
                <div className="price" style={{ fontSize: 15 }}>{vnd(i.price)}</div>
              </div>
              <InputNumber min={1} value={i.quantity} onChange={(n) => setQty(i.id, n || 1)} style={{ width: 70 }} />
              <div style={{ width: 120, textAlign: 'right', fontWeight: 700 }}>{vnd(i.price * i.quantity)}</div>
              <Button danger type="text" icon={<DeleteOutlined />} onClick={() => remove(i.id)} aria-label="Xóa" />
            </div>
          ))}
        </div>
        <div className="section" style={{ alignSelf: 'start' }}>
          <div className="section-head"><h2>Thông tin giao hàng</h2></div>
          {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} />}
          <Form layout="vertical" onFinish={placeOrder} requiredMark={false}>
            <Form.Item name="name" label="Họ tên" rules={[{ required: true, message: 'Nhập họ tên' }]}><Input size="large" /></Form.Item>
            <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true, message: 'Nhập số điện thoại' }]}><Input size="large" /></Form.Item>
            <Form.Item name="address" label="Địa chỉ" rules={[{ required: true, message: 'Nhập địa chỉ' }]}><Input.TextArea rows={2} /></Form.Item>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1px dashed var(--line)', padding: '14px 0' }}>
              <span>Tổng cộng</span><span className="price" style={{ fontSize: 22 }}>{vnd(total)}</span>
            </div>
            <Button type="primary" htmlType="submit" size="large" block loading={placing}>Đặt hàng</Button>
          </Form>
        </div>
      </div>
    </>
  );
}
