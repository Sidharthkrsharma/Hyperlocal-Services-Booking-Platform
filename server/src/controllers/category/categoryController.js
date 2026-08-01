const Category = require(
  "../../models/Category"
);

const {
  successResponse,
  errorResponse,
} = require(
  "../../utils/responseHandler"
);


// CREATE CATEGORY
const createCategory =
  async (req, res) => {
    try {
      const {
        name,
        description,
      } = req.body;

      const existingCategory =
        await Category.findOne({
          name,
        });

      if (
        existingCategory
      ) {
        return errorResponse(
          res,
          "Category already exists",
          400
        );
      }

      const category =
        await Category.create({
          name,
          description,
        });

      return successResponse(
        res,
        { category },
        "Category created",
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


// GET CATEGORIES
const getCategories =
  async (req, res) => {
    try {
      const categories =
        await Category.find({
          isActive: true,
        });

      return successResponse(
        res,
        { categories },
        "Categories fetched"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// UPDATE CATEGORY
const updateCategory =
  async (req, res) => {
    try {
      const category =
        await Category.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      return successResponse(
        res,
        { category },
        "Category updated"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// DELETE CATEGORY
const deleteCategory =
  async (req, res) => {
    try {
      await Category.findByIdAndDelete(
        req.params.id
      );

      return successResponse(
        res,
        {},
        "Category deleted"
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
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
};