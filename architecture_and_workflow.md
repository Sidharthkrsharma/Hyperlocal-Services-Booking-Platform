# LocalFix Architecture & Workflow Documentation

Welcome to the complete architectural overview of **LocalFix**. This document covers how the frontend portals and backend APIs are structured, how the modules interconnect, and the step-by-step workflows for the platform's core features.

---

## 1. High-Level Architecture

LocalFix operates on a modern **Monorepo / Multi-Frontend Architecture**, utilizing a single centralized backend to serve three distinct user interfaces.

```mermaid
graph TD
    subgraph Frontend Portals [React / Vite Frontends]
        CW[Client Web (Port 5173)]
        PW[Provider Web (Port 5174)]
        AW[Admin Web (Port 5175)]
    end

    subgraph Backend Server [Node.js / Express (Port 5000)]
        API[Express Router]
        Auth[Auth Controller]
        Prov[Provider Controller]
        Book[Booking Controller]
        Adm[Admin Controller]
    end

    subgraph Database Layer
        DB[(MongoDB)]
    end

    CW -->|API Requests| API
    PW -->|API Requests| API
    AW -->|API Requests| API

    API --> Auth
    API --> Prov
    API --> Book
    API --> Adm

    Auth & Prov & Book & Adm <--> DB
```

---

## 2. Frontend Modules & Portals

The frontend is split into three standalone React applications, each tailored for a specific role.

### A. Client Web (`apps/client-web`)
*Audience: Customers looking for services.*
- **Auth Module**: Login/Signup as a customer.
- **Home Module**: Hero section, service categories, and geolocation-based "Nearby Professionals" (`PopularProviders.jsx`).
- **Provider Discovery**: Customers can search and filter providers, then click a card to view `ProviderDetails.jsx` (which fetches data via `GET /api/providers/:id`).
- **Booking Module**: Selecting a provider opens `CreateBooking.jsx` to select a date/time. Once booked, users can monitor progress in `BookingTracking.jsx`.
- **Dashboard Module**: Customers can view their active/past bookings and notifications.

### B. Provider Web (`apps/provider-web`)
*Audience: Professionals offering services.*
- **Auth Module**: Specialized registration (`Register.jsx`) requiring category selection and an **ID Proof Document**. Registration creates the user and assigns a `pending` status.
- **Dashboard Module**: Shows incoming bookings, revenue stats, and a calendar overview.
- **Profile Module**: Providers can manage their bio, skills, pricing, availability toggle, and upload portfolio images.
- **Job Management**: Accept, reject, or mark bookings as completed.

### C. Admin Web (`apps/admin-web`)
*Audience: Platform owners & moderators.*
- **Verification Module**: `Providers.jsx` fetches `status: "pending"` providers. Admins can view uploaded ID proofs and securely click **Approve** or **Reject**.
- **User/Booking Management**: View all platform users, block/unblock accounts, and oversee global booking data.
- **Global Stats**: The dashboard pulls high-level metrics (total users, total revenue, pending verifications).

---

## 3. Backend Modules (`server/server`)

The backend is built with Express.js and structured around Mongoose models.

### Key Database Models (`src/models`)
- **User**: Base identity for everyone (`role: "customer" | "provider" | "admin"`).
- **Provider**: Linked 1-to-1 with a User. Contains `status` (`pending`, `approved`, `rejected`), `location` (Geospatial coordinates), `pricing`, `documents`, and `skills`.
- **Booking**: Links a Customer User to a Provider. Tracks date, time, status, and payment state.
- **Category**: Defines the types of services available on the platform.

### API Routing Flow
1. **Frontend Request**: e.g., Customer fetches nearby providers (`GET /api/providers/nearby`).
2. **Express Router**: `providerRoutes.js` catches the route.
3. **Middleware**: If required, `authMiddleware.js` verifies the JWT token, and `roleMiddleware.js` ensures the user has the correct role.
4. **Controller**: `providerController.js` executes the business logic (e.g., executing a `$near` geospatial MongoDB query).
5. **Response**: JSON data is sent back to the frontend to be rendered in React state.

---

## 4. Core System Workflows

### Workflow 1: The Provider Onboarding Pipeline
This flow ensures quality control before a provider goes public.

1. **Provider Web**: Professional fills out `Register.jsx`, uploading their ID link.
2. **Backend**: `authController.js` creates a User, then creates a Provider model with `status: "pending"`.
3. **Admin Web**: Admin logs in, navigates to "Pending Providers". The UI hits `GET /api/admin/providers/pending`.
4. **Admin Action**: Admin reviews the ID and clicks Approve (`PUT /api/admin/providers/:id/approve`).
5. **Database**: Provider `status` becomes `"approved"`. They are now officially live.

### Workflow 2: Customer Discovery & Booking
How a customer finds and books an approved provider.

1. **Client Web (Home)**: Customer lands on the homepage. `PopularProviders.jsx` fires `GET /api/providers/nearby`.
2. **Backend Filtering**: The backend strictly returns providers where `status: "approved"` and `isAvailable: true`.
3. **Profile View**: Customer clicks a provider card. Frontend routes to `/providers/:id` and fetches the public profile (`GET /api/providers/:id`).
4. **Booking**: Customer clicks "Book Professional", selects a date, and submits `CreateBooking.jsx`.
5. **Backend Processing**: `bookingController.js` creates a new Booking document with `status: "pending"`.
6. **Notification**: A real-time notification (via Socket.io) is dispatched to the Provider Web.

### Workflow 3: Provider Job Fulfillment
1. **Provider Web**: Professional sees the new booking on their Dashboard.
2. **Acceptance**: Provider clicks Accept (`PUT /api/bookings/:id/accept`). Status changes to `confirmed`.
3. **Fulfillment**: Provider travels to location, does the job, and clicks Complete (`PUT /api/bookings/:id/complete`).
4. **Client Web**: Customer is notified, the job is marked complete, and they are prompted to leave a Review (`Review.js` model).

## 5. Technical Deep Dive

### 5.1 Geospatial Search Engine (`$near`)
One of the most complex features is how Customers find Nearby Providers. 
- The `Provider` model utilizes a MongoDB `2dsphere` index on the `location.coordinates` field.
- When `GET /api/providers/nearby` is called, the backend parses the customer's `longitude` and `latitude`.
- A query is executed using MongoDB's `$near` operator, bounded by a `$maxDistance` (e.g., 10km radius).
- The query strictly enforces `{ status: "approved", isAvailable: true }`, ensuring only active, verified professionals are returned.

### 5.2 Deep Dive: Booking State Machine
The `Booking` model acts as a highly structured state machine linking the `Customer` and `Provider` ObjectIDs.
- **`pending`**: Initial state upon Customer creation.
- **`accepted`**: Provider explicitly accepts the job on their dashboard.
- **`on_the_way` / `in_progress`**: Granular tracking for real-time customer updates.
- **`completed`**: Job finished, triggers the Review workflow.
- **`cancelled`**: Either party aborts, requiring a `cancellationReason`.

### 5.3 Authentication & Security (`JWT` & Roles)
- **Token Generation**: On login/registration, `authController` signs a JSON Web Token (JWT) using `process.env.JWT_SECRET`.
- **`authMiddleware.js`**: Intercepts requests, strips the `Bearer` token from headers, verifies it, and attaches the active `User` object to the `req`.
- **`roleMiddleware.js`**: Enforces strict boundaries. For example, `authorizeRoles("admin")` instantly rejects Customers or Providers trying to access the `/api/admin/providers/pending` endpoint.

### 5.4 Real-time Communication (Socket.IO)
- The backend initializes an `http.createServer` and mounts `Socket.IO` onto it (`app.set("io", io)`).
- This allows controllers (e.g., `bookingController.js` and `notificationController.js`) to dispatch instant updates.
- When a Customer creates a Booking, the backend saves the `Booking` document and instantly emits a socket event to the Provider's active connection, rendering a push notification on their Dashboard without needing to refresh the page.

---

> [!NOTE]
> **Scalability & Maintenance**
> Because the architecture utilizes separate Vite projects for the frontends, you can deploy each portal to different domains (e.g., `admin.localfix.com`, `pro.localfix.com`) while connecting them all to a single robust backend server.
