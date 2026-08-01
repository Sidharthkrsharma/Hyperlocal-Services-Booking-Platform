const express = require(
  "express"
);

const cors = require(
  "cors"
);

const errorMiddleware = require(
  "./middleware/errorMiddleware"
);

const authRoutes = require(
  "./routes/authRoutes"
);

const providerRoutes = require(
  "./routes/providerRoutes"
);

const categoryRoutes = require(
  "./routes/categoryRoutes"
);

const adminRoutes = require(
  "./routes/adminRoutes"
);

const bookingRoutes = require(
  "./routes/bookingRoutes"
);

const reviewRoutes = require(
  "./routes/reviewRoutes"
);

const notificationRoutes = require(
  "./routes/notificationRoutes"
);

const app = express();

app.use(
  cors({
    origin: [
      process.env.CLIENT_URL,
      process.env.PROVIDER_URL,
      process.env.ADMIN_URL,
    ],

    credentials: true,
  })
);

app.use(
  express.json({
    limit: "10mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
  })
);


// ROUTES
app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/providers",
  providerRoutes
);

app.use(
  "/api/categories",
  categoryRoutes
);

app.use(
  "/api/admin",
  adminRoutes
);

app.use(
  "/api/bookings",
  bookingRoutes
);

app.use(
  "/api/reviews",
  reviewRoutes
);

app.use(
  "/api/notifications",
  notificationRoutes
);


// HEALTH CHECK
app.get("/", (req, res) => {
  res.json({
    success: true,
    message:
      "LocalFix API Running",
  });
});


// ERROR HANDLER
app.use(
  errorMiddleware
);

module.exports = app;