import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../features/hooks';
import { fetchPosts, addNewPost } from '../features/blog/blogSlice';
import Pagination from '../components/pagination/Pagination';

export default function BlogPage() {
    const dispatch = useAppDispatch();
    const { posts, status } = useAppSelector(state => state.blog);
    const { role, isAuthenticated } = useAppSelector(state => state.user);
    
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const [pagination, setPagination] = useState({ _page: 1, _limit: 6, _totalRows: 0 });

    useEffect(() => {
        if (status === 'idle') dispatch(fetchPosts());
    }, [status, dispatch]);

    useEffect(() => {
        setPagination(prev => ({ ...prev, _totalRows: posts.length, _page: 1 }));
    }, [posts.length]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newPost = {
            title,
            content,
            author: 'Admin',
            date: new Date().toISOString().split('T')[0]
        };
        dispatch(addNewPost(newPost));
        setTitle(''); 
        setContent('');
    };

    const indexOfLastItem = pagination._page * pagination._limit;
    const indexOfFirstItem = indexOfLastItem - pagination._limit;
    const currentPosts = posts.slice(indexOfFirstItem, indexOfLastItem);

    function handlePageChange(newPage: number) {
        setPagination(prev => ({ ...prev, _page: newPage }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (status === 'loading') return <p className="text-center py-5">Đang tải bài viết...</p>;

    return (
        <div className="container py-4" style={{ maxWidth: '1000px' }}>
            <h2 className="fw-bold mb-4" style={{ color: '#2d5016' }}>Góc Làm Vườn</h2>

            {isAuthenticated && role === 'admin' && (
                <div className="card mb-5 border-0 shadow-sm bg-light">
                    <div className="card-body">
                        <h5 className="fw-bold mb-3" style={{ color: '#2d5016' }}>Đăng bài viết mới</h5>
                        <form onSubmit={handleSubmit}>
                            <input 
                                className="form-control mb-2" 
                                placeholder="Tiêu đề bài viết..." 
                                value={title} 
                                onChange={e => setTitle(e.target.value)} 
                                required 
                            />
                            <textarea 
                                className="form-control mb-3" 
                                placeholder="Nội dung..." 
                                rows={3}
                                value={content} 
                                onChange={e => setContent(e.target.value)} 
                                required 
                            />
                            <button className="btn text-white fw-bold px-4" style={{ backgroundColor: '#2d5016' }}>
                                Đăng bài
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                {currentPosts.map(post => (
                    <div key={post.id} className="col">
                        <div className="card h-100 border-0 shadow-sm">
                            <div className="card-body p-4 d-flex flex-column">
                                <h5 className="fw-bold mb-2 text-truncate" style={{ color: '#2d5016' }}>{post.title}</h5>
                                <div className="text-muted small mb-3">
                                    Đăng bởi <strong>{post.author}</strong>
                                </div>
                                <p 
                                    className="mb-0 text-secondary flex-grow-1" 
                                    style={{ 
                                        display: '-webkit-box', 
                                        WebkitLineClamp: 4, 
                                        WebkitBoxOrient: 'vertical', 
                                        overflow: 'hidden' 
                                    }}
                                >
                                    {post.content}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Pagination 
                pagination={pagination} 
                onPageChange={handlePageChange} 
            />
        </div>
    );
}