import { Star, MessageSquare } from "lucide-react";
import "./Reviews.css";

const Reviews = ({ reviews }) => {
  return (
    <div className="reviews-section">
      <h2 className="reviews-title">
        <MessageSquare size={26} color="var(--color-primary)" />
        Customer Reviews
      </h2>

      <div className="reviews-list">
        {reviews?.length > 0 ? (
          reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <h3 className="review-customer-name">
                  {review?.customer?.name || "Anonymous"}
                </h3>

                <span className="review-rating">
                  <Star size={16} fill="currentColor" /> {review.rating}
                </span>
              </div>

              <p className="review-comment">
                "{review.comment}"
              </p>
            </div>
          ))
        ) : (
          <div className="review-empty">
            No reviews yet. Be the first to leave feedback!
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;