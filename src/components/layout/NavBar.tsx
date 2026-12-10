import { Link } from 'react-router-dom';

export default function NavBar() {
    return (
        <nav className="bg-white border-bottom shadow-sm mb-4">
            <div className="container d-flex align-items-center justify-content-center">
                <ul className="nav py-2 ms-3 gap-4">
                    <li className="nav-item">
                        <Link to="/gioi-thieu" className="nav-link fw-bold text-uppercase" style={{ color: '#2d5016' }}>
                            GIỚI THIỆU
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/san-pham" className="nav-link fw-bold text-uppercase" style={{ color: '#2d5016' }}>
                            SẢN PHẨM
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/video" className="nav-link fw-bold text-uppercase" style={{ color: '#2d5016' }}>
                            VIDEO
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/blog" className="nav-link fw-bold text-uppercase d-flex align-items-center gap-1" style={{ color: '#2d5016' }}>
                            BLOG
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/lien-he" className="nav-link fw-bold text-uppercase" style={{ color: '#2d5016' }}>
                            LIÊN HỆ
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}