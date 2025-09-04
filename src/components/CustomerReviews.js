import React, { useState } from 'react';
import Navbar2 from './Navigation';


const StarIcon = React.forwardRef(({ title, titleId, ...props }, ref) => {
  return (
   
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      data-slot="icon"
      ref={ref}
      aria-labelledby={titleId}
      {...props}
    >
      {title ? <title id={titleId}>{title}</title> : null}
      <path
        fillRule="evenodd"
        d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z"
        clipRule="evenodd"
      />
    </svg>
  );
});

const initialReviewsData = {
  average: 4,
  totalCount: 100,
  counts: [
    { rating: 5, count: 55 },
    { rating: 4, count: 15 },
    { rating: 3, count: 10 },
    { rating: 2, count: 10 },
    { rating: 1, count: 10 },
  ],
  featured: [
    {
      id: 1,
      rating: 5,
      content: '<p>I really enjoyed using this website ,its so easy to use and saves your time.</p>',
      author: 'Shriya',
      avatarSrc: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=256&h=256&q=80',
    },
    {
      id: 2,
      rating: 5,
      content: '<p>Very impressive ,this website helps me a lot ,and the chat bot is also very useful for packing stuff according to weather conditions.</p>',
      author: 'Harit',
      avatarSrc: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=256&h=256&q=80',
    },
    {
      id: 3,
      rating: 4,
      content: '<p>I love how versatile this website is. it provides hotel recommendation in budget.</p>',
      author: 'Maitri',
      avatarSrc: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixqx=oilqXxSqey&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  ],
};

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

const CustomerReviews = () => {
  const [reviewsData, setReviewsData] = useState(initialReviewsData);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    author: '',
    rating: 0,
    content: '',
    avatarSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (!newReview.author || !newReview.content || newReview.rating === 0) {
      alert('Please fill all fields and select a rating');
      setIsSubmitting(false);
      return;
    }

    // Simulate API call delay
    setTimeout(() => {
      const newReviewObj = {
        id: reviewsData.featured.length + 1,
        ...newReview,
        content: `<p>${newReview.content}</p>`,
      };

      // Update counts
      const updatedCounts = reviewsData.counts.map(item => 
        item.rating === newReview.rating 
          ? { ...item, count: item.count + 1 } 
          : item
      );

      // Calculate new average
      const totalRatings = updatedCounts.reduce((sum, item) => sum + item.count, 0);
      const sumRatings = updatedCounts.reduce((sum, item) => sum + (item.rating * item.count), 0);
      const newAverage = Math.round((sumRatings / totalRatings) * 10) / 10;

      setReviewsData({
        average: newAverage,
        totalCount: totalRatings,
        counts: updatedCounts,
        featured: [newReviewObj, ...reviewsData.featured],
      });

      // Reset form
      setNewReview({
        author: '',
        rating: 0,
        content: '',
        avatarSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      });
      setShowReviewForm(false);
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <>
    <Navbar2/>
    <div className="flex flex-col items-center justify-center my-2"></div>
    <div className="bg-gradient-to-b from-gray-900 to-gray-700 text-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
          {/* Left Column - Stats */}
          <div className="lg:col-span-4">
            <div className="bg-blue-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-blue-700">
              <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Customer Reviews</h2>

              <div className="flex items-center gap-x-3 mb-4">
                <div className="flex items-center gap-x-1">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <StarIcon
                      key={rating}
                      aria-hidden="true"
                      className={classNames(
                        reviewsData.average > rating ? 'text-yellow-400' : 'text-blue-300',
                        'h-6 w-6 flex-shrink-0'
                      )}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {reviewsData.average.toFixed(1)} <span className="text-lg font-normal text-blue-100">out of 5</span>
                  </p>
                </div>
              </div>

              <p className="text-blue-100 mb-6">
                Based on {reviewsData.totalCount.toLocaleString()} reviews
              </p>

              <div className="space-y-4 mb-8">
                {reviewsData.counts.map((count) => (
                  <div key={count.rating} className="flex items-center">
                    <p className="w-8 text-sm font-medium text-white">{count.rating} star</p>
                    <div className="flex-1 mx-3 h-3 bg-blue-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full transition-all duration-500"
                        style={{
                          width: `${(count.count / reviewsData.totalCount) * 100}%`,
                        }}
                      />
                    </div>
                    <p className="w-12 text-right text-sm text-blue-100">
                      {Math.round((count.count / reviewsData.totalCount) * 100)}%
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowReviewForm(true)}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                </svg>
                Write a Review
              </button>
            </div>
          </div>

          {/* Right Column - Reviews */}
          <div className="mt-12 lg:mt-0 lg:col-span-8 lg:col-start-5">
            {showReviewForm && (
              <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 mb-8 shadow-lg border border-blue-700 transform transition-all duration-300 animate-fade-in">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-bold text-white">Share Your Experience</h3>
                  <button
                    onClick={() => setShowReviewForm(false)}
                    className="text-blue-200 hover:text-white transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <form onSubmit={handleSubmitReview} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-blue-100 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full bg-blue-900 bg-opacity-50 border border-blue-700 rounded-lg px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Enter your name"
                      value={newReview.author}
                      onChange={(e) => setNewReview({...newReview, author: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-blue-100 mb-2">Your Rating</label>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          type="button"
                          className="focus:outline-none transform hover:scale-110 transition-transform"
                          onMouseEnter={() => setHoverRating(rating)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setNewReview({...newReview, rating})}
                        >
                          <StarIcon
                            className={classNames(
                              (hoverRating || newReview.rating) >= rating ? 'text-yellow-400' : 'text-blue-400',
                              'h-10 w-10 transition-colors duration-200'
                            )}
                          />
                        </button>
                      ))}
                    </div>
                    <p className="mt-1 text-sm text-blue-200">
                      {newReview.rating > 0 ? `You selected ${newReview.rating} star${newReview.rating > 1 ? 's' : ''}` : 'Select your rating'}
                    </p>
                  </div>
                  
                  <div>
                    <label htmlFor="review" className="block text-sm font-medium text-blue-100 mb-1">
                      Your Review
                    </label>
                    <textarea
                      id="review"
                      rows={5}
                      className="w-full bg-blue-900 bg-opacity-50 border border-blue-700 rounded-lg px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Share your thoughts about the product..."
                      value={newReview.content}
                      onChange={(e) => setNewReview({...newReview, content: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-6 py-2 bg-transparent border border-blue-400 text-blue-100 rounded-lg hover:bg-blue-700 hover:border-blue-700 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Submitting...
                        </>
                      ) : 'Submit Review'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white mb-6">Recent Reviews</h3>
              
              {reviewsData.featured.map((review) => (
                <div 
                  key={review.id} 
                  className="bg-blue-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-blue-700 transition-all hover:border-blue-500 hover:shadow-xl"
                >
                  <div className="flex items-start">
                    <img
                      alt={`${review.author}.`}
                      src={review.avatarSrc}
                      className="h-12 w-12 rounded-full border-2 border-blue-500"
                    />
                    <div className="ml-4 flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-white">{review.author}</h4>
                        <div className="flex items-center">
                          {[0, 1, 2, 3, 4].map((rating) => (
                            <StarIcon
                              key={rating}
                              aria-hidden="true"
                              className={classNames(
                                review.rating > rating ? 'text-yellow-400' : 'text-blue-400',
                                'h-5 w-5 flex-shrink-0'
                              )}
                            />
                          ))}
                          <span className="ml-2 text-sm text-blue-200">{review.rating}.0</span>
                        </div>
                      </div>
                      <div
                        className="mt-3 text-blue-100 prose prose-blue prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ __html: review.content }}
                      />
                      <div className="mt-4 text-sm text-blue-300">
                        Posted on {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add some global styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .prose-blue a {
          color: #93c5fd;
        }
        .prose-blue a:hover {
          color: #60a5fa;
          text-decoration: underline;
        }
      `}</style>
    </div>
    </>
  );
};

export default CustomerReviews;