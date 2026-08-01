const Provider = require(
  "../../models/Provider"
);

const Booking = require(
  "../../models/Booking"
);

const User = require(
  "../../models/User"
);

const AdminLog = require(
  "../../models/AdminLog"
);

const {
  successResponse,
  errorResponse,
} = require(
  "../../utils/responseHandler"
);


// DASHBOARD
const getDashboardStats =
  async (req, res) => {
    try {
      const totalUsers =
        await User.countDocuments();

      const totalProviders =
        await Provider.countDocuments();

      const pendingProviders =
        await Provider.countDocuments(
          {
            status:
              "pending",
          }
        );

      const totalBookings =
        await Booking.countDocuments();

      return successResponse(
        res,
        {
          stats: {
            totalUsers,
            totalProviders,
            pendingProviders,
            totalBookings,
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


// GET PENDING PROVIDERS
const getPendingProviders =
  async (req, res) => {
    try {
      const providers =
        await Provider.find({
          status:
            "pending",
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
        "Pending providers fetched"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// APPROVE PROVIDER
const approveProvider =
  async (req, res) => {
    try {
      const provider =
        await Provider.findById(
          req.params.id
        );

      if (!provider) {
        return errorResponse(
          res,
          "Provider not found",
          404
        );
      }

      provider.status = "approved";

      await provider.save();

      await AdminLog.create({
        admin:
          req.user._id,

        action:
          "Provider Approved",

        targetType:
          "Provider",

        targetId:
          provider._id,

        details:
          "Provider approved successfully",
      });

      return successResponse(
        res,
        { provider },
        "Provider approved"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// REJECT PROVIDER
const rejectProvider =
  async (req, res) => {
    try {
      const provider =
        await Provider.findById(
          req.params.id
        );

      if (!provider) {
        return errorResponse(
          res,
          "Provider not found",
          404
        );
      }

      provider.status = "rejected";

      await provider.save();

      await AdminLog.create({
        admin:
          req.user._id,

        action:
          "Provider Rejected",

        targetType:
          "Provider",

        targetId:
          provider._id,

        details:
          "Provider rejected",
      });

      return successResponse(
        res,
        { provider },
        "Provider rejected"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// GET ALL BOOKINGS
const getAllBookings =
  async (req, res) => {
    try {
      const bookings =
        await Booking.find()
          .populate(
            "customer",
            "-password"
          )
          .populate({
            path: "provider",

            populate: {
              path: "user",
            },
          });

      return successResponse(
        res,
        { bookings },
        "Bookings fetched"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// BLOCK USER
const blockUser =
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.params.id
        );

      if (!user) {
        return errorResponse(
          res,
          "User not found",
          404
        );
      }

      user.isBlocked =
        !user.isBlocked;

      await user.save();

      return successResponse(
        res,
        { user },
        user.isBlocked
          ? "User blocked"
          : "User unblocked"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

  const getAllUsers =
  async (req, res) => {
    try {
      const users =
        await User.find().select(
          "-password"
        );

      return successResponse(
        res,
        { users },
        "Users fetched"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };

  const assignProvider = async (
  req,
  res
) => {
  try {

    const {
      providerId,
    } = req.body;

    const booking =
      await Booking.findById(
        req.params.id
      );

    if (!booking) {
      return errorResponse(
        res,
        "Booking not found",
        404
      );
    }

    booking.provider =
      providerId;

    booking.adminAssigned =
      true;

    booking.assignedProvider =
      providerId;

    booking.assignedBy =
      req.user._id;

    booking.assignedAt =
      new Date();

    booking.status =
      "accepted";

    booking.timeline.push({
      title:
        "Provider Assigned",

      description:
        "Admin assigned provider",
    });

    await booking.save();

    return successResponse(
      res,
      { booking },
      "Provider assigned successfully"
    );

  } catch (error) {

    return errorResponse(
      res,
      error.message,
      500
    );

  }
};

const getAllProviders =
  async (req, res) => {
    try {

      const providers =
        await Provider.find({
          status:
            "approved",
        })
          .populate(
            "user",
            "-password"
          );

      return successResponse(
        res,
        { providers },
        "Providers fetched"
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
  getDashboardStats,
  getPendingProviders,
  approveProvider,
  rejectProvider,
  getAllBookings,
  blockUser,
  getAllUsers,
  assignProvider,
  getAllProviders,
};