import React, { useState } from 'react';
import './App.css'; // Assuming you have a CSS file for additional styles
import Loader from './Loader.js';

const CreateListing = () => {
    const router = useRouter()

    const [loading, setLoading] = useState(true);
    const [disabled, setDisabled] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return <Loader />;
    }

const CreateListing = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Hotel');
    const [address, setAddress] = useState('');
    const [image, setImage] = useState(null);
    const [accordionOpen, setAccordionOpen] = useState({ guidelines: false, support: false });

    const handleImageUpload = (event) => {
        setImage(event.target.files[0]);
    };

    const submitForm = () => {
        // Add your form submission logic here
        alert('Form submitted successfully!');
    };

    const toggleAccordion = (key) => {
        setAccordionOpen((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="h-screen w-full flex flex-col justify-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1739869610059-86fabc7bcd7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDk3fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D')` }}>
            {/* Navigation Bar */}
            <nav className="bg-white shadow-lg fixed w-full z-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex items-center">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/f/f9/Wikimedia_Brand_Guidelines_Update_2022_Wikimedia_Logo_Brandmark.png" className="h-8" alt="Logo" />
                        </div>
                        <div className="hidden md:flex items-center space-x-4">
                            <a href="#" className="text-blue-600 hover:text-blue-900">Home</a>
                            <a href="#" className="text-blue-600 hover:text-blue-900">Search</a>
                            <a href="#" className="text-blue-600 hover:text-blue-900">My Account</a>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="pt-20 pb-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="md:flex md:gap-8">
                        {/* Left Content */}
                        <div className="md:w-2/3">
                            <h1 className="text-3xl text-yellow-400 font-bold mb-6">Create Your Listing</h1>
                            <div className="bg-gray-300 bg-opacity-50 rounded-lg shadow-md p-6 mb-6">
                                <h2 className="text-xl text-blue-900 font-semibold mb-4">Basic Information</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-blue-900 mb-2">Title</label>
                                        <input type="text" className="w-full p-2 border rounded-md" placeholder="Enter title" value={title} onChange={(e) => setTitle(e.target.value)} />
                                    </div>
                                    <div>
                                        <label className="block text-blue-900 mb-2">Description</label>
                                        <textarea className="w-full p-2 border rounded-md" rows="4" placeholder="Enter description" value={description} onChange={(e) => setDescription(e.target.value)} />
                                    </div>
                                    <div>
                                        <label className="block text-blue-900 mb-2">Category</label>
                                        <select className="w-full p-2 border rounded-md" value={category} onChange={(e) => setCategory(e.target.value)}>
                                            <option>Hotel</option>
                                            <option>Restaurant</option>
                                            <option>Attraction</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-blue-900 mb-2">Address</label>
                                        <input type="text" className="w-full p-2 border rounded-md" placeholder="Enter address" value={address} onChange={(e) => setAddress(e.target.value)} />
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="imageUpload">Upload Image</label>
                                        <input type="file" id="imageUpload" accept="image/*" onChange={handleImageUpload} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <div className="flex justify-center">
                                    <button onClick={submitForm} className="bg-blue-700 hover:bg-blue-900 text-yellow-300 font-semibold py-3 px-6 rounded-md transition duration-300 ease-in-out">
                                        <i className="fas fa-save mr-2"></i>Submit Listing
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Sidebar */}
                        <div className="md:w-1/3">
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-xl text-blue-900 mb-4">Help & Guidance</h2>
                                <div className="space-y-4">
                                    {/* Accordion 1 */}
                                    <div className="accordion">
                                        <button className="accordion-button border-l-4 border-blue-500 pl-4 text-blue-600 w-full py-2 cursor-pointer" onClick={() => toggleAccordion('guidelines')}>
                                            Need help? Click here for guidelines
                                        </button>
                                        {accordionOpen.guidelines && (
                                            <div className="accordion-content">
                                                <p className="p-4 bg-gray-100 border border-gray-300 rounded">Detailed guidelines for users:</p>
                                                <ul className="p-4 bg-gray-100 border border-gray-300 rounded">
                                                    <li>Step 1: Enter the basic details</li>
                                                    <li>Step 2: Click Submit button</li>
                                                    <li>Step 3: Contact support if needed.</li>
                                                </ul>
                                            </div>
                                        )}
                                    </div>

                                    {/* Accordion 2 */}
                                    <div className="accordion">
                                        <button className="accordion-button border-l-4 border-blue-500 pl-4 text-blue-600 w-full py-2 cursor-pointer" onClick={() => toggleAccordion('support')}>
                                            Contact support for assistance
                                        </button>
                                        {accordionOpen.support && (
                                            <div className="accordion-content">
                                                <p className="p-4 bg-gray-100 border border-gray-300 rounded">Support contact details:</p>
                                                <ul className="p-4 bg-gray-100 border border-gray-300 rounded">
                                                    <li>Email: support@packpal.com</li>
                                                    <li>Phone: 123-456-7890</li>
                                                    <li>Hours: Monday to Friday, 9 AM to 5 PM</li>
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Mobile Navigation */}
            <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg md:hidden">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex justify-between items-center py-4">
                        <a href="#" className="text-gray-600 hover:text-gray-900">
                            <i className="fas fa-bars"></i>
                        </a>
                        <a href="#" className="text-gray-600 hover:text-gray-900">Create Listing</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900">
                            <i className="fas fa-user"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
}

export default CreateListing;