const mongoose = require(
  "mongoose"
);

const reportSchema =
  new mongoose.Schema(
    {
      reportedBy: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "User",
      },

      provider: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "Provider",
      },

      booking: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "Booking",
      },

      reason: {
        type: String,
      },

      description: {
        type: String,
      },

      status: {
        type: String,

        enum: [
          "pending",
          "resolved",
          "rejected",
        ],

        default:
          "pending",
      },
    },

    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Report",
    reportSchema
  );