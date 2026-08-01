const Booking =
  require(
    "../../models/Booking"
  );

const assignProvider =
  async (req, res) => {
    try {

      const {
        providerId,
      } = req.body;

      const booking =
        await Booking.findById(
          req.params.id
        );

      if (!booking) {
        return res.status(404)
          .json({
            success:false,
            message:"Booking not found",
          });
      }

      booking.assignedProvider =
        providerId;

      booking.assignedBy =
        req.user._id;

      booking.assignedAt =
        new Date();

      booking.status =
        "assigned";

      booking.timeline.push({
        title:
          "Provider Assigned",

        description:
          "Admin assigned provider",
      });

      await booking.save();

      res.json({
        success:true,
        message:
          "Provider assigned",
        booking,
      });

    } catch (error) {
      res.status(500)
        .json({
          success:false,
          message:error.message,
        });
    }
  };

module.exports = {
  assignProvider,
};