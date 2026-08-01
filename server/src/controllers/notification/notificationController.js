const Notification = require(
  "../../models/Notification"
);

const {
  successResponse,
  errorResponse,
} = require(
  "../../utils/responseHandler"
);


// GET NOTIFICATIONS
const getNotifications =
  async (req, res) => {
    try {
      const notifications =
        await Notification.find(
          {
            user:
              req.user._id,
          }
        ).sort({
          createdAt: -1,
        });

      return successResponse(
        res,
        { notifications },
        "Notifications fetched"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// MARK AS READ
const markAsRead =
  async (req, res) => {
    try {
      const notification =
        await Notification.findById(
          req.params.id
        );

      if (
        !notification
      ) {
        return errorResponse(
          res,
          "Notification not found",
          404
        );
      }

      notification.isRead =
        true;

      await notification.save();

      return successResponse(
        res,
        { notification },
        "Notification marked as read"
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
  getNotifications,
  markAsRead,
};