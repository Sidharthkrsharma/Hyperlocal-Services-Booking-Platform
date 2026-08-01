const mongoose = require(
  "mongoose"
);

const adminLogSchema =
  new mongoose.Schema(
    {
      admin: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "User",
      },

      action: {
        type: String,
      },

      targetType: {
        type: String,
      },

      targetId: {
        type: String,
      },

      details: {
        type: String,
      },
    },

    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "AdminLog",
    adminLogSchema
  );