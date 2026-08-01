const express = require(
  "express"
);

const protect = require(
  "../middleware/authMiddleware"
);

const {
  getNotifications,
  markAsRead,
} = require(
  "../controllers/notification/notificationController"
);

const router =
  express.Router();


// GET NOTIFICATIONS
router.get(
  "/",

  protect,

  getNotifications
);


// MARK AS READ
router.put(
  "/:id/read",

  protect,

  markAsRead
);

module.exports = router;