# LocalFix

LocalFix is a fully functional, premium hyperlocal services booking platform consisting of a Node.js/Express backend server and three distinct, custom-styled React frontend portals built using Vite and custom Vanilla CSS.

> [!TIP]
> For a deep dive into the system's inner workings, API paths, and database schema diagrams, please refer to the [Architecture & Workflow Documentation](./architecture_and_workflow.md).

---

## 🏗️ Architecture & Component Overview

The repository is structured as a monorepo containing:

*   **`server/`**: Express API server with MongoDB integration and WebSockets via Socket.io for real-time status updates.
*   **`apps/client-web/`** (Customer Portal - Port `5173`):
    *   Responsive landing page with glassmorphism components.
    *   Professional search, sorting, and categories filter feeds.
    *   Technician profile pages with pricing breakdowns, contact info, and booking forms.
    *   Service request creation and step-by-step timeline tracking page.
*   **`apps/admin-web/`** (Admin Dashboard - Port `5174`):
    *   **Verification Queue**: A secure pipeline where admins review uploaded ID proofs and securely Approve/Reject pending providers.
    *   System-wide bookings dispatch logs and personnel assigner.
    *   User accounts block/unblock control list.
    *   Interactive Category CRUD console.
*   **`apps/provider-web/`** (Provider Portal - Port `5175`):
    *   **Secure Onboarding**: Registration requires an ID Proof upload and places accounts into a `pending` lock.
    *   Jobs log board for technicians.
    *   Status pipeline selects (Accepted, On the way, In progress, Completed, Cancelled).
    *   Work availability header toggles (Online/Offline status).

---

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   MongoDB running locally or a MongoDB Atlas URI string

### Installation
From the root directory, run installations inside each subproject:

```bash
# Install backend dependencies
cd server
npm install

# Install Customer portal dependencies
cd ../apps/client-web
npm install

# Install Admin portal dependencies
cd ../apps/admin-web
npm install

# Install Provider portal dependencies
cd ../apps/provider-web
npm install
```

### Running Locally
To run the full suite, open four terminal screens:

1.  **Start Backend API Server**:
    ```bash
    cd server
    npm run dev
    ```
2.  **Start Customer Web Portal**:
    ```bash
    cd apps/client-web
    npm run dev
    ```
3.  **Start Admin Web Portal**:
    ```bash
    cd apps/admin-web
    npm run dev
    ```
4.  **Start Provider Web Portal**:
    ```bash
    cd apps/provider-web
    npm run dev
    ```

---

## 🧪 End-to-End Testing Workflow

Since the database starts blank, follow this workflow to test the ecosystem:

1.  **Configure Categories**:
    *   Go to **Admin Categories** page: [http://localhost:5174/categories](http://localhost:5174/categories).
    *   Add key categories like `Electrician`, `Plumber`, `AC Repair` with descriptions.
2.  **Register a Professional**:
    *   Go to **Provider Portal**: [http://localhost:5175/register](http://localhost:5175/register) and register a technician account (Ensure you provide an ID Proof link).
3.  **Verify Technician**:
    *   Go to **Admin Verification Queue**: [http://localhost:5174/](http://localhost:5174/) (Pending Providers).
    *   Review the specialist's skills, ID Proof document, and click **Approve**.
4.  **Book Services**:
    *   Register a customer account on the **Customer Portal**: [http://localhost:5173/register](http://localhost:5173/register) and log in.
    *   Browse approved professionals on the home page, click on their card to view their profile, and click **Book Professional**.
5.  **Dispatch & Track**:
    *   From **Admin Bookings**: Assign the technician to the booking (if not auto-assigned).
    *   From **Provider Portal**: Toggle status fields from "accepted" to "on the way" to "in progress".
    *   Watch the Customer's **Service Tracking** page update in real-time.

---

## 🎨 Premium Style Guidelines
All frontends have been updated from raw utility classes to a modular CSS design system:
*   **Customer theme**: Cool slate dark mode accents, cyan/blue primary gradients, and float animation badges.
*   **Admin theme**: High contrast slate sidebar layouts, pastel tag containers, and clean datagrid panels.
*   **Provider theme**: Warm Indigo and Teal card details with rounded glassmorphism borders and custom online state headers.
