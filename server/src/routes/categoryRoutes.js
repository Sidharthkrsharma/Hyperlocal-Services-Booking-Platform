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
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} = require(
  "../controllers/category/categoryController"
);

const router =
  express.Router();


// PUBLIC
router.get(
  "/",
  getCategories
);


// ADMIN
router.post(
  "/",

  protect,

  authorizeRoles(
    "admin"
  ),

  createCategory
);

router.put(
  "/:id",

  protect,

  authorizeRoles(
    "admin"
  ),

  updateCategory
);

router.delete(
  "/:id",

  protect,

  authorizeRoles(
    "admin"
  ),

  deleteCategory
);

module.exports = router;