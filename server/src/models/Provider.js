/*
const mongoose = require(
  "mongoose"
);

const providerSchema =
  new mongoose.Schema(
    {
      user: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "User",

        required: true,
      },

      serviceCategory: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "Category",

        required: true,
      },

      experience: {
        type: Number,
        default: 0,
      },

      description: {
        type: String,
      },

      address: {
        type: String,
      },

      profileImage: {
        type: String,
      },

      documents: [
        {
          type: String,
        },
      ],

      skills: [
        {
          type: String,
        },
      ],

      rating: {
        type: Number,
        default: 0,
      },

      totalReviews: {
        type: Number,
        default: 0,
      },

      completedJobs: {
        type: Number,
        default: 0,
      },

      availability: {
        type: Boolean,
        default: true,
      },

      verificationStatus: {
        type: String,

        enum: [
          "pending",
          "approved",
          "rejected",
        ],

        default:
          "pending",
      },

      currentLocation: {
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
    },

    {
      timestamps: true,
    }
  );

providerSchema.index({
  currentLocation:
    "2dsphere",
});

module.exports =
  mongoose.model(
    "Provider",
    providerSchema
  );
  */

const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema(
  {
    // USER REFERENCE
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // CATEGORY
    serviceCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    // BASIC INFO
    description: {
      type: String,
      default: "",
    },

address: {
  type: String,
  default: "",
},

    experience: {
      type: Number,
      default: 0,
    },

    skills: [
      {
        type: String,
      },
    ],

    languages: [
      {
        type: String,
      },
    ],

    // PROFILE IMAGE
    profileImage: {
      public_id: String,
      url: String,
    },

    // PORTFOLIO
    portfolioImages: [
      {
        public_id: String,
        url: String,
        title: String,
      },
    ],

    // CERTIFICATIONS
    certifications: [
      {
        title: String,
        issuer: String,
        year: Number,
        certificateUrl: String,
      },
    ],

    // DOCUMENTS
    documents: [
      {
        public_id: String,
        url: String,
      },
    ],

    // SERVICE PRICING
    pricing: {
      visitingCharge: {
        type: Number,
        default: 0,
      },

      minimumCharge: {
        type: Number,
        default: 0,
      },

      hourlyRate: {
        type: Number,
        default: 0,
      },

      emergencyCharge: {
        type: Number,
        default: 0,
      },
    },

    // SERVICE RADIUS
    serviceRadius: {
      type: Number,
      default: 10,
    },

    // SERVICE AREAS
    serviceAreas: [
      {
        type: String,
      },
    ],

    // WORKING HOURS
    workingHours: {
      monday: {
        start: String,
        end: String,
      },

      tuesday: {
        start: String,
        end: String,
      },

      wednesday: {
        start: String,
        end: String,
      },

      thursday: {
        start: String,
        end: String,
      },

      friday: {
        start: String,
        end: String,
      },

      saturday: {
        start: String,
        end: String,
      },

      sunday: {
        start: String,
        end: String,
      },
    },

    // AVAILABILITY
    isAvailable: {
      type: Boolean,
      default: true,
    },

    vacationMode: {
      type: Boolean,
      default: false,
    },

    // LOCATION
    location: {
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

    // RATINGS
    rating: {
      type: Number,
      default: 0,
    },

    totalRatings: {
      type: Number,
      default: 0,
    },

    completedJobs: {
      type: Number,
      default: 0,
    },

    responseRate: {
      type: Number,
      default: 100,
    },

    completionRate: {
      type: Number,
      default: 100,
    },

    // BADGES
    badges: [
      {
        type: String,
      },
    ],

    // ADMIN FLAGS
    isVerified: {
      type: Boolean,
      default: false,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isHidden: {
      type: Boolean,
      default: false,
    },

    isSuspended: {
      type: Boolean,
      default: false,
    },

    // STATUS
    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected",
      ],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

// GEO INDEX
providerSchema.index({
  location: "2dsphere",
});

module.exports = mongoose.model(
  "Provider",
  providerSchema
);