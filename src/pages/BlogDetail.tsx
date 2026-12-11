import { useParams, Link } from 'react-router-dom';
import { useAppSelector } from '../features/hooks';

export default function BlogDetail() {
    const { id } = useParams<{ id: string }>();
    const post = useAppSelector(state => state.blog.posts.find(p => p.id === id));

    if (!post) {
        return (
            <div className="container py-5 text-center">
                <h3>Không tìm thấy bài viết!</h3>
                <Link to="/blog" className="btn btn-success mt-3">Quay lại</Link>
            </div>
        );
    }

    return (
        <div className="container py-5" style={{ maxWidth: '800px' }}>
            <Link to="/blog" className="text-success text-decoration-none fw-bold mb-4 d-inline-block">
                &larr; Quay lại danh sách
            </Link>
            
            <h1 className="fw-bold mb-3" style={{ color: '#2d5016' }}>{post.title}</h1>
            
            <div className="d-flex align-items-center gap-3 text-muted mb-4 pb-3 border-bottom">
                <span>Đăng bởi: <strong>{post.author}</strong></span>
                <span>•</span>
                <span>Ngày: {post.date}</span>
            </div>

            <div className="fs-5 text-secondary" style={{ lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
                {post.content}
            </div>
        </div>
    );
}