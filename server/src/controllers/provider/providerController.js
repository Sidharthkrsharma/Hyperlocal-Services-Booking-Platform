const Provider = require(
  "../../models/Provider"
);

const Category = require(
  "../../models/Category"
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


// REGISTER PROVIDER
const registerProvider =
  async (req, res) => {
    try {
      const {
        serviceCategory,
        experience,
        description,
        address,
        skills,
        longitude,
        latitude,
      } = req.body;

      const existingProvider =
        await Provider.findOne({
          user: req.user._id,
        });

      if (
        existingProvider
      ) {
        return errorResponse(
          res,
          "Provider profile already exists",
          400
        );
      }

      const category =
        await Category.findById(
          serviceCategory
        );

      if (!category) {
        return errorResponse(
          res,
          "Invalid category",
          404
        );
      }

      const documentUrls =
        req.files?.map(
          (file) =>
            file.path
        ) || [];

      const provider =
        await Provider.create({
          user: req.user._id,

          serviceCategory,

          experience,

          description,

          address,

          skills:
            skills?.split(
              ","
            ) || [],

          documents:
            documentUrls.map(
    (url) => ({
      public_id: "",
      url,
    })
  ),

          location:
            {
              type: "Point",

              coordinates: [
                Number(
                  longitude
                ),

                Number(
                  latitude
                ),
              ],
            },
        });

      return successResponse(
        res,
        { provider },
        "Provider registration submitted",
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


// GET PROVIDER PROFILE
const getProviderProfile = async (
  req,
  res
) => {
  try {

    const provider =
      await Provider.findOne({
        user: req.user._id,
      })
      .populate("user", "-password")
      .populate("serviceCategory");

    if (!provider) {
      return errorResponse(
        res,
        "Provider not found",
        404
      );
    }

    return successResponse(
      res,
      { provider },
      "Profile fetched"
    );

  } catch (error) {

    return errorResponse(
      res,
      error.message,
      500
    );

  }
};

// GET NEARBY PROVIDERS
const getNearbyProviders =
  async (req, res) => {
    try {
      const {
        longitude,
        latitude,
        category,
      } = req.query;

      const query = {
        status:
          "approved",

        isAvailable: true,
      };

      if (category) {
        query.serviceCategory =
          category;
      }

      const providers =
        await Provider.find({
          ...query,

          location:
            {
              $near: {
                $geometry:
                  {
                    type:
                      "Point",

                    coordinates:
                      [
                        Number(
                          longitude
                        ),

                        Number(
                          latitude
                        ),
                      ],
                  },

                $maxDistance: 10000,
              },
            },
        })
          .populate(
            "user",
            "-password"
          )
          .populate(
            "serviceCategory"
          );

      return successResponse(
        res,
        { providers },
        "Nearby providers fetched"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

// GET PROVIDER BY ID (PUBLIC)
const getProviderById = async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id)
      .populate("user", "-password")
      .populate("serviceCategory");

    if (!provider) {
      return errorResponse(res, "Provider not found", 404);
    }

    return successResponse(res, { provider }, "Provider fetched");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};


// TOGGLE AVAILABILITY
const toggleAvailability =
  async (req, res) => {
    try {

      const provider =
        await Provider.findOne({
          user: req.user._id,
        });

      if (!provider) {
        return errorResponse(
          res,
          "Provider not found",
          404
        );
      }

      provider.isAvailable =
        !provider.isAvailable;

      await provider.save();

      return successResponse(
        res,
        {
          isAvailable:
            provider.isAvailable,
        },
        "Availability updated"
      );

    } catch (error) {

      return errorResponse(
        res,
        error.message,
        500
      );

    }
  };


/*
  const getProviderProfile =
  async (req, res) => {
    try {
      const provider =
        await Provider.findOne({
          user:
            req.user._id,
        })
          .populate(
            "user",
            "-password"
          )
          .populate(
            "serviceCategory"
          );

      if (!provider) {
        return errorResponse(
          res,
          "Provider not found",
          404
        );
      }

      return successResponse(
        res,
        { provider },
        "Profile fetched"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };
*/

  const updateProviderProfile =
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

      const {
        description,
        experience,
        skills,
        languages,
        serviceRadius,
        serviceAreas,
      } = req.body;

      provider.description =
        description ||
        provider.description;

      provider.experience =
        experience ||
        provider.experience;

      provider.skills =
        skills ||
        provider.skills;

      provider.languages =
        languages ||
        provider.languages;

      provider.serviceRadius =
        serviceRadius ||
        provider.serviceRadius;

      provider.serviceAreas =
        serviceAreas ||
        provider.serviceAreas;

      await provider.save();

      return successResponse(
        res,
        { provider },
        "Profile updated"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

const updatePricing =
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

      provider.pricing =
        req.body;

      await provider.save();

      return successResponse(
        res,
        { provider },
        "Pricing updated"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

  const updateAvailability =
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

      provider.isAvailable =
        req.body.isAvailable;

      provider.vacationMode =
        req.body.vacationMode;

      provider.workingHours =
        req.body.workingHours;

      await provider.save();

      return successResponse(
        res,
        { provider },
        "Availability updated"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

const addPortfolioImage =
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

      provider.portfolioImages.push({
        public_id:
          req.body.public_id,

        url:
          req.body.url,

        title:
          req.body.title,
      });

      await provider.save();

      return successResponse(
        res,
        { provider },
        "Portfolio image added"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

  const deletePortfolioImage =
  async (req, res) => {
    try {
      const provider =
        await Provider.findOne({
          user:
            req.user._id,
        });

      provider.portfolioImages =
        provider.portfolioImages.filter(
          (image) =>
            image._id.toString() !==
            req.params.imageId
        );

      await provider.save();

      return successResponse(
        res,
        { provider },
        "Portfolio image deleted"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

  const getDashboardStats =
  async (req, res) => {
    try {

      const provider =
        await Provider.findOne({
          user: req.user._id,
        });

      if (!provider) {
        return errorResponse(
          res,
          "Provider not found",
          404
        );
      }

      const totalBookings =
        await Booking.countDocuments({
          provider: provider._id,
        });

      const completedBookings =
        await Booking.countDocuments({
          provider: provider._id,
          status: "completed",
        });

      const pendingBookings =
        await Booking.countDocuments({
          provider: provider._id,
          status: "pending",
        });

      return successResponse(
        res,
        {
          stats: {
            totalBookings,
            completedBookings,
            pendingBookings,
          },
        },
        "Dashboard stats fetched"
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
};