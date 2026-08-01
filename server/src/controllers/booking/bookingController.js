const Booking = require(
  "../../models/Booking"
);

const Provider = require(
  "../../models/Provider"
);

const Notification = require(
  "../../models/Notification"
);

const {
  successResponse,
  errorResponse,
} = require(
  "../../utils/responseHandler"
);


// CREATE BOOKING
const createBooking =
  async (req, res) => {
    try {
      const {
        provider,
        category,
        bookingDate,
        serviceAddress,
        longitude,
        latitude,
        problemDescription,
      } = req.body;

      const providerExists =
        await Provider.findById(
          provider
        );

      if (
        !providerExists
      ) {
        return errorResponse(
          res,
          "Provider not found",
          404
        );
      }

      const booking =
        await Booking.create({
          customer:
            req.user._id,

          provider,

          category,

          bookingDate,

          serviceAddress,

          problemDescription,

          customerLocation:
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

      await Notification.create({
        user:
          providerExists.user,

        title:
          "New Booking",

        message:
          "You received a new booking request",
      });

      return successResponse(
        res,
        { booking },
        "Booking created",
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


// CUSTOMER BOOKINGS
const getCustomerBookings =
  async (req, res) => {
    try {
      const bookings =
        await Booking.find({
          customer:
            req.user._id,
        })
          .populate({
            path: "provider",

            populate: {
              path: "user",
            },
          })
          .populate(
            "category"
          );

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


// PROVIDER BOOKINGS
const getProviderBookings =
  async (req, res) => {
    try {

      // FIND PROVIDER PROFILE
      const provider =
        await Provider.findOne({
          user:
            req.user._id,
        });

      if (!provider) {
        return errorResponse(
          res,
          "Provider profile not found",
          404
        );
      }

      const bookings =
        await Booking.find({
          provider:
            provider._id,
        })
          .populate(
            "customer",
            "-password"
          )
          .populate(
            "category"
          )
          .sort({
            createdAt: -1,
          });

      return successResponse(
        res,
        { bookings },
        "Provider bookings fetched"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// UPDATE BOOKING STATUS
const updateBookingStatus =
  async (req, res) => {
    try {
      const {
        status,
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

      booking.status =
        status;

      await booking.save();

      // POPULATE UPDATED BOOKING
      const updatedBooking =
        await Booking.findById(
          booking._id
        )
          .populate({
            path: "provider",
            populate: {
              path: "user",
            },
          })
          .populate(
            "customer"
          )
          .populate(
            "category"
          );

      // SOCKET EVENT
      const io =
        req.app.get("io");

      io.emit(
        "bookingStatusChanged",
        updatedBooking
      );

      await Notification.create({
        user:
          booking.customer,

        title:
          "Booking Updated",

        message: `Booking status updated to ${status}`,
      });

      return successResponse(
        res,
        { booking: updatedBooking },
        "Booking updated"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        500
      );
    }
  };


// CANCEL BOOKING
const cancelBooking =
  async (req, res) => {
    try {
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

      booking.status =
        "cancelled";

      booking.cancelledBy =
        req.user.role;

      booking.cancellationReason =
        req.body.reason;

      await booking.save();

      return successResponse(
        res,
        { booking },
        "Booking cancelled"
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
  createBooking,
  getCustomerBookings,
  getProviderBookings,
  updateBookingStatus,
  cancelBooking,
};