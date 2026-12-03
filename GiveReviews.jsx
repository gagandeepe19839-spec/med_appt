import React, { useState } from "react";

function GiveReviews({ onReviewSubmit }) {
  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState("5");
  const [reviewText, setReviewText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitted) return;

    const reviewData = {
      name: reviewerName,
      rating,
      review: reviewText,
    };

    if (onReviewSubmit) {
      onReviewSubmit(reviewData);
    }

    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={reviewerName}
        onChange={(e) => setReviewerName(e.target.value)}
        disabled={submitted}
        required
      />

      <select
        name="rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        disabled={submitted}
      >
        <option value="5">5 - Excellent</option>
        <option value="4">4 - Good</option>
        <option value="3">3 - Average</option>
        <option value="2">2 - Poor</option>
        <option value="1">1 - Very Poor</option>
      </select>

      <textarea
        name="review"
        placeholder="Write your review..."
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
        disabled={submitted}
        required
      />

      <button type="submit" disabled={submitted}>
        {submitted ? "Review Submitted" : "Submit Review"}
      </button>

      {submitted && <p>Thank you! Your review has been submitted.</p>}
    </form>
  );
}

export default GiveReviews;
