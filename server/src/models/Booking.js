/*
const mongoose = require(
  "mongoose"
);

const bookingSchema =
  new mongoose.Schema(
    {
      customer: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "User",

        required: true,
      },

      provider: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "Provider",

        required: true,
      },

      category: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "Category",
      },

      bookingDate: {
        type: Date,
        required: true,
      },

      serviceAddress: {
        type: String,
        required: true,
      },

      customerLocation: {
        type: {
          type: String,
          enum: ["Point"],
          default:
            "Point",
        },

        coordinates: {
          type: [Number],
          default: [0, 0],
        },
      },

      problemDescription: {
        type: String,
      },

      images: [
        {
          type: String,
        },
      ],

      status: {
        type: String,

        enum: [
          "pending",
          "accepted",
          "on_the_way",
          "in_progress",
          "completed",
          "cancelled",
        ],

        default:
          "pending",
      },

      adminAssigned: {
        type: Boolean,
        default: false,
      },

      cancelledBy: {
        type: String,
      },

      cancellationReason: {
        type: String,
      },
    },

    assignedProvider: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Provider",
},

assignedBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
},

assignedAt: Date,

priority: {
  type: String,
  enum: [
    "low",
    "medium",
    "high",
    "emergency",
  ],
  default: "medium",
},

timeline: [
  {
    title: String,
    description: String,
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
],

    {
      timestamps: true,
    }
  );

bookingSchema.index({
  customerLocation:
    "2dsphere",
});



module.exports =
  mongoose.model(
    "Booking",
    bookingSchema
  );
*/

const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Provider",
      // Changed to false because a booking might start as "pending" 
      // without an assigned provider initially, especially if an admin assigns it later.
      required: false, 
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },

    bookingDate: {
      type: Date,
      required: true,
    },

    serviceAddress: {
      type: String,
      required: true,
    },

    customerLocation: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },

    problemDescription: {
      type: String,
    },

    images: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "on_the_way",
        "in_progress",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },

    adminAssigned: {
      type: Boolean,
      default: false,
    },

    assignedProvider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Provider",
    },

    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    assignedAt: {
      type: Date,
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high", "emergency"],
      default: "medium",
    },

    timeline: [
      {
        title: String,
        description: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    cancelledBy: {
      type: String,
    },

    cancellationReason: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Enable geospatial queries for location-based provider matchmaking
bookingSchema.index({
  customerLocation: "2dsphere",
});

module.exports = mongoose.model("Booking", bookingSchema);