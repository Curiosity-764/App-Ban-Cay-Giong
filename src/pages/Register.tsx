import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        try {
            await axios.post('http://localhost:3001/users', {
                name: name,
                email: email,
                password: password,
                role: 'user'
            });

            setSuccess(true);
            setTimeout(() => {
                navigate('/login');
            }, 1500);
        } catch (err) {
            setError('Có lỗi xảy ra trong quá trình đăng ký!');
        }
    };

    return (
        <div className="container py-5" style={{ maxWidth: '400px' }}>
            <h2 className="text-center mb-4">Đăng Ký Tài Khoản</h2>

            {error && <div className="alert alert-danger text-center">{error}</div>}
            
            {success && (
                <div className="alert alert-success text-center">
                    Đăng ký thành công! Đang chuyển hướng...
                </div>
            )}

            <form onSubmit={handleRegister}>
                <div className="mb-3">
                    <label className="form-label">Họ và Tên</label>
                    <input 
                        type="text" 
                        className="form-control"
                        placeholder="Nguyễn Văn A"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={success}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input 
                        type="email" 
                        className="form-control"
                        placeholder="email@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={success}
                    />
                </div>

                <div className="mb-4">
                    <label className="form-label">Mật khẩu</label>
                    <input 
                        type="password" 
                        className="form-control"
                        placeholder="Nhập mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={success}
                    />
                </div>

                <button type="submit" className="btn btn-success w-100 fw-bold" disabled={success}>
                    Đăng ký
                </button>
            </form>

            <div className="text-center mt-4">
                <small className="text-muted">
                    Đã có tài khoản? <Link to="/login" className="text-success text-decoration-none fw-bold">Đăng nhập ngay</Link>
                </small>
            </div>
        </div>
    );
}