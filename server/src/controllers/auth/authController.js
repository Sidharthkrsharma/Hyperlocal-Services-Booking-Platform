const bcrypt = require(
  "bcryptjs"
);

const User = require(
  "../../models/User"
);

const Provider = require(
  "../../models/Provider"
);

const generateToken = require(
  "../../utils/jwt"
);

const {
  successResponse,
  errorResponse,
} = require(
  "../../utils/responseHandler"
);


// REGISTER
const register = async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
      phone,
      password,
      role,
    } = req.body;

    const existingUser =
      await User.findOne({
        email,
      });

    if (existingUser) {
      return errorResponse(
        res,
        "Email already exists",
        400
      );
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await User.create({
        name,
        email,
        phone,
        password:
          hashedPassword,
        role,
      });

    if (role === "provider") {
      const { serviceCategory, description, experience, address, idProofUrl } = req.body;
      if (!serviceCategory) {
        // Rollback user creation if missing critical provider field
        await User.findByIdAndDelete(user._id);
        return errorResponse(res, "Service Category is required for providers", 400);
      }
      
      if (!idProofUrl) {
        await User.findByIdAndDelete(user._id);
        return errorResponse(res, "ID Proof Document URL is required", 400);
      }
      
      await Provider.create({
        user: user._id,
        serviceCategory,
        description: description || "",
        experience: experience || 0,
        address: address || "",
        status: "pending",
        documents: [{ url: idProofUrl, public_id: "id_proof_" + Date.now() }],
        location: {
          type: "Point",
          coordinates: [77.5946, 12.9716], // Default Bangalore coordinates to match PopularProviders search
        }
      });
    }

    return successResponse(
      res,
      {
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },

        token:
          generateToken(
            user._id
          ),
      },

      "Registration successful",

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


// LOGIN
const login = async (
  req,
  res
) => {
  try {
    const {
      email,
      password,
    } = req.body;

    const user =
      await User.findOne({
        email,
      });

    if (!user) {
      return errorResponse(
        res,
        "Invalid credentials",
        401
      );
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return errorResponse(
        res,
        "Invalid credentials",
        401
      );
    }

    if (user.isBlocked) {
      return errorResponse(
        res,
        "Account blocked",
        403
      );
    }

    return successResponse(
      res,
      {
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          profileImage:
            user.profileImage,
        },

        token:
          generateToken(
            user._id
          ),
      },

      "Login successful"
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message,
      500
    );
  }
};


// GET PROFILE
const getProfile = async (
  req,
  res
) => {
  try {
    const user =
      await User.findById(
        req.user._id
      ).select(
        "-password"
      );

    return successResponse(
      res,
      { user },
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

module.exports = {
  register,
  login,
  getProfile,
};