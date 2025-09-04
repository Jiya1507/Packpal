import React, { useState, useRef } from 'react';
import { FaTrash } from 'react-icons/fa';
import Navbar2 from './Navigation';

const DiaryCard = ({ entry, onDelete }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    
    const handleCardClick = (e) => {
        // Don't flip if clicking on delete button
        if (e.target.closest('.delete-btn')) return;
        e.stopPropagation();
        setIsFlipped(!isFlipped);
    };

    const handleCloseClick = (e) => {
        e.stopPropagation();
        setIsFlipped(false);
    };

    const handleDelete = (e) => {
        e.stopPropagation();
        onDelete(entry.id);
    };
    
    return (
        <div 
            className="relative h-64 rounded-lg overflow-hidden shadow-md cursor-pointer diary-card"
            onClick={handleCardClick}
        >
             <button 
                className="absolute top-2 right-2 z-10 p-2 text-white bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 delete-btn"
                onClick={handleDelete}
                title="Delete entry"
            >
                <FaTrash className="text-sm" />
            </button>
            {/* Card Front (Image) */}
            <div 
                className={`absolute inset-0 transition-all duration-500 ${isFlipped ? 'opacity-0' : 'opacity-100'}`}
                style={{ backfaceVisibility: 'hidden' }}
            >
                {entry.image ? (
                    <img
                        src={entry.image}
                        alt={entry.title}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
                        No Image
                    </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                    <h3 className="text-white font-semibold text-lg">{entry.title}</h3>
                    <p className="text-gray-300 text-sm">{entry.date}</p>
                </div>
            </div>

            {/* Card Back (Description) */}
            <div 
                className={`absolute inset-0 bg-amber-100 p-4 transition-all duration-500 flex flex-col ${isFlipped ? 'opacity-100' : 'opacity-0'}`}
                style={{ backfaceVisibility: 'hidden' }}
            >
                <h3 className="text-xl font-bold text-amber-800 mb-2">{entry.title}</h3>
                <p className="text-gray-700 flex-grow overflow-y-auto">{entry.content}</p>
                <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-gray-500">{entry.date}</span>
                    <span className={`text-sm px-2 py-1 rounded ${entry.isPublic ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                        {entry.isPublic ? 'Public' : 'Private'}
                    </span>
                </div>
                <button 
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                    onClick={handleCloseClick}
                >
                    ✕
                </button>
                 {/* Delete button on the back */}
                 <button 
                    className="absolute bottom-2 right-2 p-2 text-white bg-red-500 rounded-full delete-btn"
                    onClick={handleDelete}
                    title="Delete entry"
                >
                    <FaTrash className="text-sm" />
                </button>
            </div>
        </div>
    );
};

function Book() {
    const [currentPage, setCurrentPage] = useState(0);
    const [diaryEntries, setDiaryEntries] = useState([]);
    const [publicEntries, setPublicEntries] = useState([]);
    const [newEntry, setNewEntry] = useState({
        title: '',
        content: '',
        image: null,
        isPublic: false
    });
    const [isFlipping, setIsFlipping] = useState(false);
    const [flipDirection, setFlipDirection] = useState('');
    const bookRef = useRef(null);
    const fileInputRef = useRef(null);
    const handleDeleteEntry = (id) => {
        setDiaryEntries(prevEntries => prevEntries.filter(entry => entry.id !== id));
        setPublicEntries(prevEntries => prevEntries.filter(entry => entry.id !== id));
    };

    // Initialize with sample data
    useState(() => {
        const sampleEntries = [
            {
                id: 1,
                title: 'Mountain Adventure',
                content: 'The view from the summit was breathtaking! Made it to the top after 6 hours of hiking.',
                image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
                isPublic: true,
                date: '2024-03-15'
            },
            {
                id: 2,
                title: 'Beach Paradise',
                content: 'Spent the entire week relaxing by the ocean. The sunset tonight was particularly magical.',
                image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
                isPublic: false,
                date: '2024-02-20'
            }
        ];

        setDiaryEntries(sampleEntries);
        setPublicEntries(sampleEntries.filter(entry => entry.isPublic));
    }, []);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setNewEntry({
            ...newEntry,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            
            reader.onloadend = () => {
                setNewEntry({
                    ...newEntry,
                    image: reader.result
                });
            };
            
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const entry = {
            ...newEntry,
            id: Date.now(),
            date: new Date().toISOString().split('T')[0]
        };

        setDiaryEntries([...diaryEntries, entry]);
        if (entry.isPublic) {
            setPublicEntries([...publicEntries, entry]);
        }

        setNewEntry({
            title: '',
            content: '',
            image: null,
            isPublic: false
        });  
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const flipPage = (direction) => {
        if (isFlipping) return;

        setIsFlipping(true);
        setFlipDirection(direction);

        setTimeout(() => {
            setIsFlipping(false);
            setCurrentPage(prev => {
                if (direction === 'next' && prev < 2) return prev + 1;
                if (direction === 'prev' && prev > 0) return prev - 1;
                return prev;
            });
        }, 800);
    };

    const handleBookClick = (e) => {
        if (e.target.closest('.diary-card') || 
            e.target.tagName === 'INPUT' || 
            e.target.tagName === 'TEXTAREA' || 
            e.target.tagName === 'BUTTON') {
            return;
        }

        const bookWidth = bookRef.current.offsetWidth;
        const clickPosition = e.clientX - bookRef.current.getBoundingClientRect().left;

        if (clickPosition < bookWidth / 3) {
            flipPage('prev');
        } else if (clickPosition > (bookWidth / 3) * 2) {
            flipPage('next');
        }
    };

    return (
        <>
        <Navbar2/>
        <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4">
            <div
                className={`relative w-full max-w-4xl h-[600px] bg-white shadow-xl rounded-lg overflow-hidden transition-all duration-300 transform-style-preserve-3d perspective-2000 ${isFlipping ? `flipping-${flipDirection}` : ''}`}
                onClick={handleBookClick}
                ref={bookRef}
            >
                {/* Cover Page */}
                <div className={`absolute w-full h-full bg-gradient-to-br from-blue-200 to-blue-100 flex flex-col items-center justify-center text-center transition-all duration-300 ${currentPage === 0 ? 'z-10 opacity-100' : 'z-0 opacity-0'}`}>
                    <div className="object-contain">
                        <img src="https://m.media-amazon.com/images/I/61yMap4IxEL._AC_UF1000,1000_QL80_.jpg" alt="Diary Cover" />
                    </div>
                    <h1 className="text-5xl font-bold text-gray-800 mb-6">My Travel Diary</h1>
                    <p className="text-2xl text-gray-600">Click on the sides to flip pages</p>
                    <div className="absolute bottom-8 right-8 w-24 h-24 opacity-20">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                            <path fill="none" stroke="currentColor" strokeWidth="2" d="M20,20 L80,20 L80,80 L20,80 Z M30,30 L70,30 L70,70 L30,70 Z" />
                        </svg>
                    </div>
                </div>

                {/* Personal Diary Page */}
                <div className={`absolute w-full h-full bg-amber-50 p-8 overflow-y-auto transition-all duration-300 ${currentPage === 1 ? 'z-10 opacity-100' : 'z-0 opacity-0'}`}>
                    <h2 className="text-3xl font-bold text-amber-800 text-center mb-8 pb-2 border-b-2 border-amber-300">My Travel Stories</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {diaryEntries.map(entry => (
                            <DiaryCard key={entry.id} entry={entry}
                            onDelete={handleDeleteEntry} />
                        ))}
                    </div>

                    <div className="bg-white bg-opacity-80 p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold text-amber-800 mb-4">Add New Entry</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                name="title"
                                placeholder="Title"
                                value={newEntry.title}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-400"
                            />
                            <textarea
                                name="content"
                                placeholder="Write your experience..."
                                value={newEntry.content}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 border border-amber-300 rounded h-24 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            />
                            
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-700">Upload Image</label>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleImageChange}
                                    accept="image/*"
                                    className="block w-full text-sm text-gray-500
                                    file:mr-4 file:py-2 file:px-4
                                    file:rounded file:border-0
                                    file:text-sm file:font-semibold
                                    file:bg-amber-50 file:text-amber-700
                                    hover:file:bg-amber-100"
                                />
                                {newEntry.image && (
                                    <div className="mt-2">
                                        <p className="text-sm text-gray-600">Image selected</p>
                                        <img 
                                            src={newEntry.image} 
                                            alt="Preview" 
                                            className="mt-1 h-20 object-cover rounded"
                                        />
                                    </div>
                                )}
                            </div>
                            
                            <label className="flex items-center space-x-2 text-gray-700">
                                <input
                                    type="checkbox"
                                    name="isPublic"
                                    checked={newEntry.isPublic}
                                    onChange={handleInputChange}
                                    className="rounded text-amber-600 focus:ring-amber-400"
                                />
                                <span>Share publicly</span>
                            </label>
                            <button
                                type="submit"
                                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded transition duration-200"
                            >
                                Add Entry
                            </button>
                        </form>
                    </div>
                </div>

                {/* Public Stories Page */}
                <div className={`absolute w-full h-full bg-amber-50 p-8 overflow-y-auto transition-all duration-300 ${currentPage === 2 ? 'z-10 opacity-100' : 'z-0 opacity-0'}`}>
                    <h2 className="text-3xl font-bold text-amber-800 text-center mb-8 pb-2 border-b-2 border-amber-300">Shared Travel Stories</h2>

                    {publicEntries.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {publicEntries.map(entry => (
                                <DiaryCard key={entry.id} entry={entry}
                                onDelete={handleDeleteEntry} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-gray-500 text-xl mt-16">No public stories yet. Be the first to share!</p>
                    )}
                </div>
            </div>
        </div>
        </>
    );
}

export default Book;