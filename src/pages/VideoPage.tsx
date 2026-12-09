import { useRef, useState } from 'react';

type Video = {
    id: number;
    title: string;
    description: string;
    thumbnail: string;
    embedUrl: string;
};

const videos: Video[] = [
    {
        id: 1,
        title: 'Kỹ thuật trồng',
        description: 'Để có rau gia vị ăn quanh năm thì hãy thử mẹo này nhé!',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/7KzFRyDizOQ',
    },
    {
        id: 2,
        title: 'Kỹ thuật trồng',
        description: 'Những loại hoa Tết được nhiều người ưa chuộng',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/VUIPoh_cJhM',
    },
    {
        id: 3,
        title: 'Kỹ thuật trồng',
        description: 'Cây giống quýt đường đang có trái',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/ccDH9hB3kZw',
    },
    {
        id: 4,
        title: 'Kỹ thuật trồng',
        description: 'Giâm cành tía tô đơn giản, cắm là lên ngay',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/1AqlY0hDM8o',
    },
    {
        id: 5,
        title: 'Kỹ thuật trồng ',
        description: 'Tiêu lốt thơm, cay nồng, các bác nên thử trồng nha!',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/c7-InP4qaeI',
    },
    {
        id: 6,
        title: 'Kỹ thuật trồng ',
        description: 'Địa điểm bán cây con rau giống tại Sài Gòn',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/7hPfr-9jvls',
    },
    {
        id: 7,
        title: 'Kỹ thuật trồng ',
        description: 'Đậu bắp trồng được bao nhiêu cây trong một chậu',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/th5pFfdI6h4',
    },
    {
        id: 8,
        title: 'Kỹ thuật trồng ',
        description: 'Buổi ngoại khoá trồng cây của các em cùng đất Orgamix 3in1',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/573kJAvqs_8',
    },
    {
        id: 9,
        title: 'Kỹ thuật trồng ',
        description: 'Đậu Rồng mùa mưa dễ chăm lắm, các bác thử mẹo này nha!',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/dc5NnVT9yKA',
    },
    {
        id: 10,
        title: 'Kỹ thuật trồng ',
        description: 'Xương Sông loại rau ngon lại tốt cho sức khoẻ',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/qlEpwT1eEsE',
    },
    {
        id: 11,
        title: 'Kỹ thuật trồng ',
        description: '🌱 CÂY KHỎE – ĐẤT TƠI – TRÁI NGỌT NẶNG KÝ 🌱✨ Bí quyết từ HUMIC ACID USA',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/ybzcshMN6es',
    },
    {
        id: 12,
        title: 'Kỹ thuật trồng ',
        description: 'Ngải cứu bài thuốc quý trong vườn nhà',
        thumbnail: '',
        embedUrl: 'https://www.youtube.com/embed/1Ep-WI28WZQ',
    },
];
const fallbackThumbnail =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
            <rect width="640" height="360" fill="#eef2f3"/>
            <rect x="260" y="130" width="120" height="100" rx="16" fill="#cbd5d8"/>
            <circle cx="320" cy="180" r="42" fill="#9fb2b7"/>
        </svg>
    `);

function getVideoThumbnail(video: Video) {
    if (video.thumbnail) return video.thumbnail;

    const match = video.embedUrl.match(/(?:embed\/|youtu\.be\/|[?&]v=)([^?&]+)/);
    return match
        ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg`
        : fallbackThumbnail;
}

export default function VideoPage() {
    const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
    const playerRef = useRef<HTMLDivElement>(null);

    const selectVideo = (video: Video) => {
        setSelectedVideo(video);

        requestAnimationFrame(() => {
            playerRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        });
    };

    return (
        <div className="container py-4">
            <h2 className="fw-bold mb-4" style={{ color: '#2d5016' }}>
                Video hướng dẫn
            </h2>

            {selectedVideo && (
                <div ref={playerRef} className="ratio ratio-16x9 mb-4">
                    <iframe
                        src={selectedVideo.embedUrl}
                        title={selectedVideo.title}
                        allowFullScreen
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                </div>
            )}

            <div className="row g-4">
                {videos.map((video) => (
                    <div className="col-12 col-md-6 col-lg-4" key={video.id}>
                        <button
                            type="button"
                            className="card border-0 shadow-sm w-100 text-start"
                            onClick={() => selectVideo(video)}
                            style={{ borderRadius: '12px', background: '#fff' }}
                        >
                            <div className="position-relative">
                                <img
                                    src={getVideoThumbnail(video)}
                                    alt={video.title}
                                    loading="lazy"
                                    className="card-img-top"
                                    style={{
                                        height: '220px',
                                        objectFit: 'cover',
                                    }}
                                    onError={(event) => {
                                        event.currentTarget.onerror = null;
                                        event.currentTarget.src = fallbackThumbnail;
                                    }}
                                />

                                <span
                                    className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
                                    style={{
                                        width: '64px',
                                        height: '64px',
                                        left: '50%',
                                        top: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        background: 'rgba(255, 255, 255, 0.9)',
                                        color: '#e53935',
                                        fontSize: '28px',
                                    }}
                                >
                  ▶
                </span>
                            </div>

                            <div className="card-body">
                                <h6 className="fw-bold mb-2">{video.title}</h6>
                                <p className="text-muted mb-0">{video.description}</p>
                            </div>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}