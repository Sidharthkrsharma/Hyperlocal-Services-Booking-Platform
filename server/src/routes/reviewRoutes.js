const express = require(
  "express"
);

const protect = require(
  "../middleware/authMiddleware"
);

const authorizeRoles = require(
  "../middleware/roleMiddleware"
);

const {
  addReview,
  getProviderReviews,
  hideReview,
} = require(
  "../controllers/review/reviewController"
);

const router =
  express.Router();


// ADD REVIEW
router.post(
  "/",

  protect,

  authorizeRoles(
    "customer"
  ),

  addReview
);


// GET PROVIDER REVIEWS
router.get(
  "/provider/:id",

  getProviderReviews
);


// HIDE REVIEW
router.put(
  "/:id/hide",

  protect,

  authorizeRoles(
    "admin"
  ),

  hideReview
);

module.exports = router;