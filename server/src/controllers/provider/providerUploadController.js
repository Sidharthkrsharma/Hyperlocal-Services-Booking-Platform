const cloudinary = require(
  "../../config/cloudinary"
);

const Provider = require(
  "../../models/Provider"
);

const {
  successResponse,
  errorResponse,
} = require(
  "../../utils/responseHandler"
);

const uploadProfileImage =
  async (req, res) => {
    try {

      if (!req.file) {
        return errorResponse(
          res,
          "Image required",
          400
        );
      }

      const result =
        await cloudinary.uploader.upload(
          req.file.path,
          {
            folder:
              "localfix/providers/profile",
          }
        );

      const provider =
        await Provider.findOne({
          user:
            req.user._id,
        });

      provider.profileImage = {
        public_id:
          result.public_id,

        url:
          result.secure_url,
      };

      await provider.save();

      return successResponse(
        res,
        {
          profileImage:
            provider.profileImage,
        },
        "Profile image uploaded"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

const uploadPortfolioImage =
  async (req, res) => {
    try {

      const provider =
        await Provider.findOne({
          user:
            req.user._id,
        });
        if (!provider) {
  return errorResponse(
    res,
    "Provider not found",
    404
  );
}

      const result =
        await cloudinary.uploader.upload(
          req.file.path,
          {
            folder:
              "localfix/providers/portfolio",
          }
        );

      provider.portfolioImages.push({
        public_id:
          result.public_id,

        url:
          result.secure_url,

        title:
          req.body.title,
      });

      await provider.save();

      return successResponse(
        res,
        { provider },
        "Portfolio uploaded"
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
  uploadProfileImage,
  uploadPortfolioImage,
};