import { useAppDispatch, useAppSelector } from '../features/hooks';
import { clearOrders } from '../features/orders/orderSlice';
import { Link } from 'react-router-dom';

export default function OrderHistoryPage() {
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.user);
    const allOrders = useAppSelector((state) => state.orders.items);

    const ownerKey = user.email || (user.userId ? `id:${user.userId}` : null);

    if (!user.isAuthenticated || !ownerKey) {
        return (
            <div className="container py-5 text-center">
                <h3>Vui lòng đăng nhập để xem đơn hàng</h3>
                <Link to="/login" className="btn btn-success mt-3">Đăng nhập</Link>
            </div>
        );
    }

    const orders = allOrders.filter((order) => order.ownerKey === ownerKey);

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0" style={{ color: '#2d5016' }}>Lịch sử đơn hàng</h2>
                {orders.length > 0 && (
                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => {
                        if (window.confirm('Xóa lịch sử đơn hàng của tài khoản này?')) dispatch(clearOrders(ownerKey));
                    }}>Xóa lịch sử</button>
                )}
            </div>

            {orders.length === 0 ? (
                <div className="card border-0 shadow-sm text-center py-5">
                    <div className="fs-1">📦</div>
                    <h5 className="mt-3">Bạn chưa có đơn hàng nào</h5>
                </div>
            ) : orders.map((order) => (
                <article key={order.id} className="card border-0 shadow-sm mb-4">
                    <div className="card-header bg-white d-flex justify-content-between py-3">
                        <div><strong>Mã đơn: {order.id}</strong><div className="small text-muted">{new Date(order.createdAt).toLocaleString('vi-VN')}</div></div>
                        <span className="badge align-self-start bg-warning text-dark px-3 py-2">{order.status}</span>
                    </div>
                    <div className="card-body">
                        {order.items.map((item) => (
                            <div key={item.id} className="d-flex align-items-center gap-3 border-bottom pb-3 mb-3">
                                <img src={item.image} alt={item.name} width="72" height="72" className="rounded" style={{ objectFit: 'cover' }} />
                                <div className="flex-grow-1"><div className="fw-semibold">{item.name}</div><div className="small text-muted">Số lượng: {item.quantity}</div></div>
                                <strong className="text-danger">{(item.price * item.quantity).toLocaleString('vi-VN')}đ</strong>
                            </div>
                        ))}
                        <div className="d-flex justify-content-between"><span>Tạm tính</span><strong>{order.subtotal.toLocaleString('vi-VN')}đ</strong></div>
                        <div className="d-flex justify-content-between"><span>Phí vận chuyển</span><strong>{order.shipping.toLocaleString('vi-VN')}đ</strong></div>
                        <hr />
                        <div className="d-flex justify-content-between fs-5"><strong>Tổng cộng</strong><strong className="text-danger">{order.total.toLocaleString('vi-VN')}đ</strong></div>
                    </div>
                </article>
            ))}
        </div>
    );
}