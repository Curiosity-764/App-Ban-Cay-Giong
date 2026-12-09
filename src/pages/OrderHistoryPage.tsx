import { useAppDispatch, useAppSelector } from '../features/hooks';
import { clearOrders } from '../features/orders/orderSlice.ts';

export default function OrderHistoryPage() {
    const dispatch = useAppDispatch();
    const orders = useAppSelector((state) => state.orders.items);

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0" style={{ color: '#2d5016' }}>Lịch sử đơn hàng</h2>
                {orders.length > 0 && (
                    <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => {
                            if (window.confirm('Xóa toàn bộ lịch sử đơn hàng?')) dispatch(clearOrders());
                        }}
                    >
                        Xóa lịch sử
                    </button>
                )}
            </div>

            {orders.length === 0 ? (
                <div className="card border-0 shadow-sm text-center py-5">
                    <div className="fs-1">📦</div>
                    <h5 className="mt-3">Bạn chưa có đơn hàng nào</h5>
                    <p className="text-muted mb-0">Các đơn hàng đã đặt sẽ xuất hiện tại đây.</p>
                </div>
            ) : (
                <div className="d-flex flex-column gap-4">
                    {orders.map((order) => (
                        <article key={order.id} className="card border-0 shadow-sm">
                            <div className="card-header bg-white d-flex flex-wrap justify-content-between gap-2 py-3">
                                <div>
                                    <strong>Mã đơn: {order.id}</strong>
                                    <div className="small text-muted">
                                        {new Date(order.createdAt).toLocaleString('vi-VN')}
                                    </div>
                                </div>
                                <span className="badge align-self-start bg-warning text-dark px-3 py-2">
                                    {order.status}
                                </span>
                            </div>

                            <div className="card-body">
                                <div className="row g-4">
                                    <div className="col-md-7">
                                        {order.items.map((item) => (
                                            <div key={item.id} className="d-flex align-items-center gap-3 border-bottom pb-3 mb-3">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    width="72"
                                                    height="72"
                                                    className="rounded"
                                                    style={{ objectFit: 'cover' }}
                                                />
                                                <div className="flex-grow-1">
                                                    <div className="fw-semibold">{item.name}</div>
                                                    <div className="small text-muted">Số lượng: {item.quantity}</div>
                                                </div>
                                                <strong className="text-danger text-nowrap">
                                                    {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                                </strong>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="col-md-5">
                                        <div className="bg-light rounded p-3">
                                            <h6 className="fw-bold mb-3">Thông tin nhận hàng</h6>
                                            <p className="mb-1"><strong>{order.customer.fullName}</strong></p>
                                            <p className="mb-1">{order.customer.phone}</p>
                                            <p className="mb-3">{order.customer.address}</p>
                                            {order.customer.note && (
                                                <p className="small text-muted mb-3">Ghi chú: {order.customer.note}</p>
                                            )}
                                            <div className="d-flex justify-content-between"><span>Tạm tính</span><strong>{order.subtotal.toLocaleString('vi-VN')}đ</strong></div>
                                            <div className="d-flex justify-content-between"><span>Phí vận chuyển</span><strong>{order.shipping.toLocaleString('vi-VN')}đ</strong></div>
                                            <hr />
                                            <div className="d-flex justify-content-between fs-5"><strong>Tổng cộng</strong><strong className="text-danger">{order.total.toLocaleString('vi-VN')}đ</strong></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
