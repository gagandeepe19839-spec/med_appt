
import React, { useState } from "react";

function GiveReviews() {
  const [rating, setRating] = useState("");
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!rating || !review.trim()) {
      setMessage("Please provide a rating and review.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          rating: Number(rating),
          review
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit review");
      }

      setSubmitted(true);
      setMessage("Thank you! Your review has been submitted.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="give-reviews">
      <h2>Give Your Review</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="rating">Rating</label>
        <select
          id="rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          disabled={submitted}
          required
        >
          <option value="">Select Rating</option>
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Very Good</option>
          <option value="3">3 - Good</option>
          <option value="2">2 - Fair</option>
          <option value="1">1 - Poor</option>
        </select>

        <label htmlFor="review">Your Review</label>
        <textarea
          id="review"
          placeholder="Write your feedback here..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          disabled={submitted}
          required
        />

        <button type="submit" disabled={submitted}>
          {submitted ? "Review Submitted" : "Submit Review"}
        </button>
      </form>

      {message && <p role="status">{message}</p>}
    </div>
  );
}

export default GiveReviews;
