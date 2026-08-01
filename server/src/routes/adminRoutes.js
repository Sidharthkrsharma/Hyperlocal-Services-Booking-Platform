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
 getDashboardStats,
  getPendingProviders,
  approveProvider,
  rejectProvider,
  getAllBookings,
  blockUser,
  getAllUsers,
  assignProvider,
  getAllProviders,
} = require(
  "../controllers/admin/adminController"
);

const router =
  express.Router();


// DASHBOARD
router.get(
  "/dashboard",

  protect,

  authorizeRoles(
    "admin"
  ),

  getDashboardStats
);


// PROVIDERS
router.get(
  "/providers/pending",

  protect,

  authorizeRoles(
    "admin"
  ),

  getPendingProviders
);

router.put(
  "/providers/:id/approve",

  protect,

  authorizeRoles(
    "admin"
  ),

  approveProvider
);

router.put(
  "/providers/:id/reject",

  protect,

  authorizeRoles(
    "admin"
  ),

  rejectProvider
);

router.get(
  "/providers",

  protect,

  authorizeRoles(
    "admin"
  ),

  getAllProviders
);


// BOOKINGS
router.get(
  "/bookings",

  protect,

  authorizeRoles(
    "admin"
  ),

  getAllBookings
);


// USERS
router.put(
  "/users/:id/block",

  protect,

  authorizeRoles(
    "admin"
  ),

  blockUser
);

router.get(
  "/users",

  protect,

  authorizeRoles(
    "admin"
  ),

  getAllUsers
);

router.put(
  "/bookings/:id/assign",

  protect,

  authorizeRoles(
    "admin"
  ),

  assignProvider
);

module.exports = router;