const Review = require(
  "../../models/Review"
);

const Provider = require(
  "../../models/Provider"
);

const Booking = require(
  "../../models/Booking"
);

const {
  successResponse,
  errorResponse,
} = require(
  "../../utils/responseHandler"
);


// ADD REVIEW
const addReview =
  async (req, res) => {
    try {
      const {
        provider,
        booking,
        rating,
        comment,
      } = req.body;

      const bookingExists =
        await Booking.findById(
          booking
        );

      if (
        !bookingExists
      ) {
        return errorResponse(
          res,
          "Booking not found",
          404
        );
      }

      if (
        bookingExists.status !==
        "completed"
      ) {
        return errorResponse(
          res,
          "Review allowed only after completion",
          400
        );
      }

      const existingReview =
        await Review.findOne({
          customer:
            req.user._id,

          booking,
        });

      if (
        existingReview
      ) {
        return errorResponse(
          res,
          "Review already submitted",
          400
        );
      }

      const review =
        await Review.create({
          customer:
            req.user._id,

          provider,

          booking,

          rating,

          comment,
        });

      const reviews =
        await Review.find({
          provider,
          isHidden: false,
        });

      const totalRatings =
        reviews.reduce(
          (
            acc,
            item
          ) =>
            acc +
            item.rating,
          0
        );

      const averageRating =
        totalRatings /
        reviews.length;

      await Provider.findByIdAndUpdate(
        provider,
        {
          rating:
            averageRating.toFixed(
              1
            ),

          totalReviews:
            reviews.length,
        }
      );

      return successResponse(
        res,
        { review },
        "Review submitted",
        201
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// GET PROVIDER REVIEWS
const getProviderReviews =
  async (req, res) => {
    try {
      const reviews =
        await Review.find({
          provider:
            req.params.id,

          isHidden: false,
        })
          .populate(
            "customer",
            "-password"
          )
          .sort({
            createdAt: -1,
          });

      return successResponse(
        res,
        { reviews },
        "Reviews fetched"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// HIDE REVIEW
const hideReview =
  async (req, res) => {
    try {
      const review =
        await Review.findById(
          req.params.id
        );

      if (!review) {
        return errorResponse(
          res,
          "Review not found",
          404
        );
      }

      review.isHidden =
        true;

      await review.save();

      return successResponse(
        res,
        { review },
        "Review hidden"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

module.exports = {
  addReview,
  getProviderReviews,
  hideReview,
};