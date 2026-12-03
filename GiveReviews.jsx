
import React, { useState } from "react";

// Popup component
const Popup = ({ trigger, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <span onClick={() => setIsOpen(true)}>
        {trigger}
      </span>

      {isOpen && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button
              type="button"
              className="popup-close"
              onClick={() => setIsOpen(false)}
            >
              X
            </button>

            {children}
          </div>
        </div>
      )}
    </>
  );
};

const GiveReviews = ({
  report,
  reviewData,
  setReviewData
}) => {
  const [localReviewData, setLocalReviewData] = useState({});
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState("5");

  // Use shared review data when provided
  const currentReviewData = reviewData ?? localReviewData;
  const updateReviewData = setReviewData ?? setLocalReviewData;

  // Get report serial number
  const serialNumber = report?.serialNumber;

  // Check whether this report already has a review
  const reviewExists = Boolean(
    serialNumber && currentReviewData?.[serialNumber]
  );

  // Submit review
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!serialNumber || !name.trim() || !review.trim()) {
      alert("Please enter your name and review.");
      return;
    }

    // Prevent duplicate reviews for the same report
    if (currentReviewData?.[serialNumber]) {
      return;
    }

    const submittedReview = {
      name: name.trim(),
      review: review.trim(),
      rating: Number(rating),
      serialNumber: serialNumber
    };

    // Save review against the report serial number
    updateReviewData((previousData) => ({
      ...previousData,
      [serialNumber]: submittedReview
    }));

    setName("");
    setReview("");
    setRating("5");
  };

  return (
    <div className="give-reviews">

      {reviewExists ? (
        <button type="button" disabled>
          Review Given
        </button>
      ) : (
        <Popup
          trigger={
            <button type="button">
              Give Review
            </button>
          }
        >
          <div className="review-form">
            <h2>Give Your Review</h2>

            <form onSubmit={handleSubmit}>

              <div>
                <label htmlFor={`review-name-${serialNumber}`}>
                  Name
                </label>

                <input
                  id={`review-name-${serialNumber}`}
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor={`review-text-${serialNumber}`}>
                  Review
                </label>

                <textarea
                  id={`review-text-${serialNumber}`}
                  placeholder="Write your review"
                  value={review}
                  onChange={(event) => setReview(event.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor={`review-rating-${serialNumber}`}>
                  Rating
                </label>

                <select
                  id={`review-rating-${serialNumber}`}
                  value={rating}
                  onChange={(event) => setRating(event.target.value)}
                >
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Very Good</option>
                  <option value="3">3 - Good</option>
                  <option value="2">2 - Average</option>
                  <option value="1">1 - Poor</option>
                </select>
              </div>

              <button type="submit">
                Submit Review
              </button>

            </form>
          </div>
        </Popup>
      )}

    </div>
  );
};

export default GiveReviews;
