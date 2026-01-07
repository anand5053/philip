import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, X } from 'lucide-react';
import IMG from '@/assets/images/piano_bg.jpg';
import { getApiBaseUrl, getImageUrl } from '@/lib/imageHelper';

const Gallery = () => {
    const [playingVideos, setPlayingVideos] = useState({});
    const [mutedVideos, setMutedVideos] = useState({});
    const [filter, setFilter] = useState('all');
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [galleryItems, setGalleryItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const videoRefs = useRef({});

    // Fetch gallery items from backend
    useEffect(() => {
        const fetchGalleryItems = async () => {
            try {
                const baseURL = getApiBaseUrl();
                const response = await fetch(`${baseURL}/api/gallery`);
                if (response.ok) {
                    const data = await response.json();
                    // Transform backend data to match frontend structure
                    const items = data.map(item => ({
                        id: item.id,
                        type: item.mediaType,
                        src: getImageUrl(item.mediaUrl), // Use getImageUrl to construct full URL
                        alt: item.title || item.description || `Gallery ${item.mediaType}`,
                        title: item.title,
                        description: item.description
                    }));
                    setGalleryItems(items);
                } else {
                    throw new Error('Failed to fetch gallery items');
                }
            } catch (error) {
                console.error('Error fetching gallery items:', error);
                // Fallback to hardcoded data if API fails
                const fallbackItems = [
                    { id: 1, type: 'image', src: '/src/assets/images/Image_1.jpg', alt: 'Piano Lesson 1' },
                    { id: 2, type: 'video', src: '/src/assets/video/bg.mp4', alt: 'Piano Performance' },
                    { id: 3, type: 'image', src: '/src/assets/images/K_1.png', alt: 'Kids Piano Class' },
                    { id: 4, type: 'video', src: '/src/assets/video/card.mp4', alt: 'Student Performance' },
                    { id: 5, type: 'image', src: '/src/assets/images/Adult_4.jpg', alt: 'Adult Piano Class' },
                    { id: 6, type: 'video', src: '/src/assets/video/Pro_bg.mp4', alt: 'Professional Piano' },
                    { id: 7, type: 'image', src: '/src/assets/images/Pro_4.png', alt: 'Piano Concert' },
                    { id: 8, type: 'video', src: '/src/assets/video/bg_2.mp4', alt: 'Online Piano Lesson' },
                    { id: 9, type: 'image', src: '/src/assets/images/K_2.png', alt: 'Children Learning Piano' },
                    { id: 10, type: 'image', src: '/src/assets/images/Pro_1.jpg', alt: 'Professional Pianist' },
                    { id: 11, type: 'image', src: '/src/assets/images/Image_2.jpg', alt: 'Piano Practice' },
                    { id: 12, type: 'image', src: '/src/assets/images/Image_3.jpg', alt: 'Music Education' },
                ];
                setGalleryItems(fallbackItems);
            } finally {
                setLoading(false);
            }
        };

        fetchGalleryItems();
    }, []);

    const togglePlay = (id, src) => {
        // Instead of playing small video inline, open popup
        setSelectedVideo(src);
    };

    const toggleMute = (id) => {
        const video = videoRefs.current[id];
        if (!video) return;
        video.muted = !video.muted;
        setMutedVideos((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    const filteredItems = filter === 'all' ? galleryItems : galleryItems.filter((i) => i.type === filter);

    if (loading) {
        return (
            <div className="min-h-screen py-16 bg-black dark:bg-black flex items-center justify-center">
                <div className="text-white text-xl">Loading gallery...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-16 bg-black dark:bg-black">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
                    <source src="/src/assets/video/bg.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black opacity-60"></div>

                <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Gallery</h1>
                    <p className="text-lg md:text-xl text-white font-medium">
                        Explore our collection of images and videos showcasing piano lessons and performances.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4">
                {/* Filter Buttons */}
                <div className="flex justify-center gap-4 my-8">
                    {['all', 'image', 'video'].map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilter(type)}
                            className={`px-6 py-2 rounded-full font-medium transition-colors ${filter === type
                                    ? 'border-2 border-green-400 text-white'
                                    : 'bg-emerald-100 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            {type === 'all' ? 'All' : type === 'image' ? 'Images' : 'Videos'}
                        </button>
                    ))}
                </div>

                {/* Masonry Layout */}
                <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className="relative break-inside-avoid rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
                        >
                            {item.type === 'image' ? (
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    className="w-full object-cover transition-transform duration-500 hover:scale-105"
                                    loading="lazy"
                                />
                            ) : (
                                <div className="relative">
                                    <video
                                        ref={(el) => (videoRefs.current[item.id] = el)}
                                        src={item.src}
                                        className="w-full object-cover"
                                        loop
                                        muted
                                        playsInline
                                        preload="yes"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                                        <div className="flex space-x-4">
                                            <button
                                                onClick={() => togglePlay(item.id, item.src)}
                                                className="bg-white bg-opacity-80 rounded-full p-3 hover:bg-opacity-100 transition-all"
                                            >
                                                <Play className="w-6 h-6 text-gray-800 ml-1" />
                                            </button>
                                            <button
                                                onClick={() => toggleMute(item.id)}
                                                className="bg-white bg-opacity-80 rounded-full p-3 hover:bg-opacity-100 transition-all"
                                            >
                                                {mutedVideos[item.id] !== false ? (
                                                    <VolumeX className="w-6 h-6 text-gray-800" />
                                                ) : (
                                                    <Volume2 className="w-6 h-6 text-gray-800" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
                                <p className="text-white font-medium text-sm">{item.alt}</p>
                            </div>
                            <div className="absolute top-3 right-3 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded-full">
                                {item.type === 'video' ? 'Video' : 'Image'}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Popup Modal for Video */}
            {selectedVideo && (
                <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                    <div className="relative w-full max-w-5xl">
                        <button
                            onClick={() => setSelectedVideo(null)}
                            className="absolute -top-10 right-0 text-white hover:text-gray-300"
                        >
                            <X size={30} />
                        </button>
                        <video
                            src={selectedVideo}
                            controls
                            autoPlay
                            className="w-full max-h-[85vh] rounded-lg shadow-2xl"
                        />
                    </div>
                </div>
            )}

            <div className="container mx-auto px-4 py-8">
                <div className="relative group">
                    <img src={IMG} alt="Piano" className="w-full rounded-xl shadow-2xl opacity-40" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-8 max-w-2xl">
                            <h2 className="text-1xl md:text-4xl font-bold text-white mb-4">
                                Discover Your Musical Journey
                            </h2>
                            <p className="text-green-200 text-sm md:text-xl font-light">
                                Unlock the joy of piano playing with our expert instructors
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Gallery;