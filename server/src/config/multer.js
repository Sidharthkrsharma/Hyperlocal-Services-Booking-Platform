const multer = require(
  "multer"
);

const {
  CloudinaryStorage,
} = require(
  "multer-storage-cloudinary"
);

const cloudinary = require(
  "./cloudinary"
);

const storage =
  new CloudinaryStorage({
    cloudinary,

    params: async (
      req,
      file
    ) => ({
      folder:
        "localfix/providers",

      allowed_formats: [
        "jpg",
        "jpeg",
        "png",
        "pdf",
      ],
    }),
  });

const upload = multer({
  storage,
});

module.exports = upload;