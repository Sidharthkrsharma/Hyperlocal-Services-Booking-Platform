const express = require("express");

const protect = require(
  "../middleware/authMiddleware"
);

const authorizeRoles = require(
  "../middleware/roleMiddleware"
);

const upload = require(
  "../middleware/uploadMiddleware"
);

const {
  registerProvider,
  getProviderProfile,
  getNearbyProviders,
  toggleAvailability,
  updateProviderProfile,
  updatePricing,
  updateAvailability,
  addPortfolioImage,
  deletePortfolioImage,
  getDashboardStats,
  getProviderById,
} = require(
  "../controllers/provider/providerController.js"
);

const {
  uploadProfileImage,
  uploadPortfolioImage,
} = require(
  "../controllers/provider/providerUploadController.js"
);

const router = express.Router();
console.log(
  "Provider Routes Loaded"
);

// REGISTER PROVIDER
router.post(
  "/register",
  protect,
  authorizeRoles("provider"),
  upload.array("documents", 5),
  registerProvider
);


// PROFILE IMAGE UPLOAD
router.post(
  "/profile-image",
  protect,
  authorizeRoles("provider"),
  upload.single("image"),
  uploadProfileImage
);


// PORTFOLIO IMAGE UPLOAD
router.post(
  "/portfolio-image",
  protect,
  authorizeRoles("provider"),
  upload.single("image"),
  uploadPortfolioImage
);

router.get(
  "/dashboard",
  protect,
  authorizeRoles("provider"),
  getDashboardStats
);

// GET PROVIDER PROFILE
router.get(
  "/profile",
  protect,
  authorizeRoles("provider"),
  getProviderProfile
);


// UPDATE PROVIDER PROFILE
router.put(
  "/profile",
  protect,
  authorizeRoles("provider"),
  updateProviderProfile
);


// UPDATE PRICING
router.put(
  "/pricing",
  protect,
  authorizeRoles("provider"),
  updatePricing
);


// UPDATE AVAILABILITY
router.put(
  "/availability",
  protect,
  authorizeRoles("provider"),
  updateAvailability
);


/*
// TOGGLE AVAILABILITY
router.put(
  "/availability",
  protect,
  authorizeRoles("provider"),
  toggleAvailability
);
*/

// ADD PORTFOLIO ENTRY
router.post(
  "/portfolio",
  protect,
  authorizeRoles("provider"),
  addPortfolioImage
);


// DELETE PORTFOLIO ENTRY
router.delete(
  "/portfolio/:imageId",
  protect,
  authorizeRoles("provider"),
  deletePortfolioImage
);


// GET NEARBY PROVIDERS
router.get(
  "/nearby",
  getNearbyProviders
);

// GET PROVIDER BY ID (PUBLIC)
router.get(
  "/:id",
  getProviderById
);

module.exports = router;