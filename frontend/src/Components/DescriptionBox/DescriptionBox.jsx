import React, { useState } from "react";
import "./DescriptionBox.css";

const DescriptionBox = ({ initialDescription, initialReviews = [] }) => {
  const [activeTab, setActiveTab] = useState("description");
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState("");

  const handleAddReview = () => {
    if (newReview.trim() === "") return;
    setReviews([...reviews, newReview]);
    setNewReview("");
  };

  return (
    <div className="descriptionbox">
      {/* Tab Navigator */}
      <div className="descriptionbox-navigator">
        <div
          className={`descriptionbox-nav-box ${activeTab === "description" ? "" : "fade"}`}
          onClick={() => setActiveTab("description")}
        >
          Description
        </div>
        <div
          className={`descriptionbox-nav-box ${activeTab === "reviews" ? "" : "fade"}`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews ({reviews.length})
        </div>
      </div>

      {/* Tab Content */}
      <div className="descriptionbox-content">
        {activeTab === "description" && (
          <div className="descriptionbox-description">
            <p>
              An e-commerce website is an online platform that facilitates the
              buying and selling of products or services over the internet. It
              serves as a virtual marketplace where businesses and individuals can
              showcase their products, interact with customers, and conduct
              transactions without the need for a physical presence. E-commerce
              websites have gained immense popularity due to their convenience,
              accessibility, and the global reach they offer.
            </p>
            <p>
              E-commerce websites typically display products or services along with
              detailed descriptions, images, prices, and any available variations
              (e.g., sizes, colors). Each product usually has its own dedicated page
              with relevant information.
            </p>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="descriptionbox-reviews">
            {/* Review List */}
            {reviews.length === 0 ? (
              <p>No reviews yet. Be the first to review!</p>
            ) : (
              <ul className="reviews-list">
                {reviews.map((review, index) => (
                  <li key={index}>{review}</li>
                ))}
              </ul>
            )}

            {/* Add New Review */}
            <div className="add-review">
              <textarea
                placeholder="Write your review..."
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
              />
              <button onClick={handleAddReview}>Submit Review</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DescriptionBox;
