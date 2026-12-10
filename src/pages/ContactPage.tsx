import { useState } from 'react';

export default function ContactPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        
        setTimeout(() => {
            setIsSubmitted(false);
        }, 5000);
    };

    return (
        <div className="bg-light min-vh-100">
            <div className="text-center py-5 bg-white border-bottom">
                <h1 className="fw-bold mb-4" style={{ color: '#2d5016' }}>
                    LIÊN HỆ ĐỂ ĐƯỢC TƯ VẤN
                </h1>
                <div className="container">
                    <div className="row justify-content-center g-4">
                        <div className="col-md-4">
                            <div className="fw-bold mb-2">CỬA HÀNG</div>
                            <p className="text-muted small mb-0">171 Nguyễn Văn Khối, Phường 8, Gò Vấp, TP. HCM</p>
                            <p className="text-muted small">Hotline: 0909 123 409</p>
                        </div>
                        <div className="col-md-4">
                            <div className="fw-bold mb-2">EMAIL</div>
                            <p className="text-muted small mb-0">kinhdoanh@nonglamgarden.com</p>
                            <p className="text-muted small">Hỗ trợ 24/7</p>
                        </div>
                        <div className="col-md-4">
                            <div className="fw-bold mb-2">FACEBOOK</div>
                            <a href="#" className="text-success text-decoration-none small">
                                facebook.com/nonglamgarden
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4 p-md-5">
                                <h2 className="text-center fw-bold mb-2" style={{ color: '#2d5016' }}>
                                    LIÊN HỆ NHANH
                                </h2>
                                <p className="text-center text-muted mb-5">
                                    Vui lòng để lại thông tin, quản trị viên sẽ liên hệ lại với bạn sớm nhất.
                                </p>

                                {isSubmitted ? (
                                    <div className="text-center py-5">
                                        <div 
                                            className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle mb-4" 
                                            style={{ width: '80px', height: '80px' }}
                                        >
                                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#198754" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                            </svg>
                                        </div>
                                        <h4 className="fw-bold text-success mb-3">Gửi Yêu Cầu Thành Công!</h4>
                                        <p className="text-muted mb-0">
                                            Cảm ơn bạn đã liên hệ. Quản trị viên đã nhận được yêu cầu hỗ trợ của bạn và sẽ phản hồi qua email trong thời gian sớm nhất.
                                        </p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit}>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold">Tên của bạn <span className="text-danger">*</span></label>
                                                <input 
                                                    type="text" 
                                                    className="form-control form-control-lg bg-light" 
                                                    required 
                                                    placeholder="Nguyễn Văn A"
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold">Địa chỉ Email <span className="text-danger">*</span></label>
                                                <input 
                                                    type="email" 
                                                    className="form-control form-control-lg bg-light" 
                                                    required 
                                                    placeholder="email@example.com"
                                                />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-semibold">Tiêu đề</label>
                                                <input 
                                                    type="text" 
                                                    className="form-control form-control-lg bg-light" 
                                                    placeholder="Nhập tiêu đề câu hỏi..."
                                                />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-semibold">Nội dung <span className="text-danger">*</span></label>
                                                <textarea 
                                                    className="form-control form-control-lg bg-light" 
                                                    rows={5} 
                                                    required
                                                    placeholder="Nhập nội dung cần hỗ trợ..."
                                                ></textarea>
                                            </div>
                                            <div className="col-12 mt-4">
                                                <button 
                                                    type="submit" 
                                                    className="btn btn-lg w-100 fw-bold text-white py-3 rounded-3"
                                                    style={{ backgroundColor: '#2d5016' }}
                                                >
                                                    Gửi Yêu Cầu
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}