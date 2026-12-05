# SkillLink – Local Services Marketplace

SkillLink is a web application that connects customers with service providers in their community. Customers can discover services, view provider information, and book services. Providers can manage their service listings and respond to customer bookings.

## Team Members

- Tumwesige Nelson
- Oweki Denis
- Yain Huento

## Product Demo Summary

SkillLink helps people find and book local services in one place. Customers can browse service listings, view provider profiles, and request services without having to search through social media or multiple apps. Providers can showcase their services and manage customer requests more easily.

A typical customer flow starts with creating an account, browsing available services, and submitting a booking request. Providers can then review those requests, accept or reject them, and keep track of their bookings through the dashboard.

The main value of SkillLink is giving both customers and providers a simple way to connect, manage bookings, and keep everything organized in one platform.

- DEMO CREDENTIALS (Auth.Js):
  - **name:** John Doe
  - **role:** Customer
  - **email:** johndoe@email.com
  - **password:** 12345678
  - ----
  - **name:** Jane Doe
  - **role:** Provider
  - **email:** janedoe@email.com
  - **password:** 12345678

## Technology Stack

- **Framework:** Next.js 16
- **Frontend:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** MongoDB
- **Authentication:** Auth.js (NextAuth.js)
- **Password Security:** bcryptjs

## Main Features

### Authentication and Accounts

- Customer and provider registration.
- Login using email and password.
- Passwords are hashed before being stored.
- Role-based access for customers and providers.
- Profile viewing and updating.

### Customer Features

- Browse active service listings.
- View individual service details.
- Book available services.
- Cancel existing bookings.
- View personal bookings.

### Provider Features

- Create service listings.
- View and manage their listings.
- Update or delete their own listings.
- View bookings associated with their services.
- Update booking statuses.

## Application Routes

| Route            | Description                                  |
| ---------------- | -------------------------------------------- |
| `/`              | Home page                                    |
| `/services`      | Browse available services                    |
| `/services/[id]` | View service details and book a service      |
| `/profile`       | View and update the signed-in user's profile |
| `/profile/[id]`  | View a user's profile                        |
| `/dashboard`     | Dashboard                                    |

## Getting Started

### Requirements

- Node.js
- npm
- MongoDB database connection

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yainhue/wdd430-team11.git
   cd wdd430-team11
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root.

4. Configure the following environment variables:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   AUTH_SECRET=your_generated_auth_secret
   ```

   Generate an authentication secret with:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

### Available Commands

| Command         | Purpose                      |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Start the production server  |
| `npm run lint`  | Run ESLint                   |

## API Notes

The application uses Next.js Route Handlers to provide API functionality. Most API responses use JSON. Protected endpoints require an authenticated session, and some operations also require a specific user role.

### Authentication

| Endpoint                  | Method    | Description                     |
| ------------------------- | --------- | ------------------------------- |
| `/api/auth/[...nextauth]` | GET, POST | Auth.js authentication handlers |
| `/api/register`           | POST      | Register a customer or provider |

Registration validates submitted details, hashes the password, and stores the new account in MongoDB.

### Profiles

| Endpoint       | Method | Access         | Description                              |
| -------------- | ------ | -------------- | ---------------------------------------- |
| `/api/profile` | GET    | Signed-in user | Retrieve the current user's profile      |
| `/api/profile` | PATCH  | Signed-in user | Update the current user's name and email |

### Services

| Endpoint             | Method | Access                                      | Description                                                   |
| -------------------- | ------ | ------------------------------------------- | ------------------------------------------------------------- |
| `/api/services`      | GET    | Public; `mine=true` requires provider login | Retrieve active listings or the signed-in provider's listings |
| `/api/services`      | POST   | Provider                                    | Create a service listing                                      |
| `/api/services/[id]` | GET    | Public                                      | Retrieve an active service listing                            |
| `/api/services/[id]` | PATCH  | Listing owner (provider)                    | Update a service listing                                      |
| `/api/services/[id]` | DELETE | Listing owner (provider)                    | Delete a service listing                                      |

### Bookings

| Endpoint                    | Method | Access                        | Description                                                                                                                                      |
| --------------------------- | ------ | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/api/bookings`             | GET    | Signed-in user                | Without `?mine=true`, returns all bookings to any signed-in user. With `?mine=true`, returns bookings associated with the signed-in user's role. |
| `/api/bookings/create`      | POST   | Customer                      | Create a booking for an active service                                                                                                           |
| `/api/bookings/[id]/cancel` | DELETE | Booking customer              | Cancel a booking                                                                                                                                 |
| `/api/bookings/[id]/status` | PATCH  | Provider who owns the booking | Update a booking status                                                                                                                          |

Supported booking statuses are `pending`, `accepted`, `rejected`, and `completed`.

### API Error Handling

The API uses HTTP status codes to communicate request results. Common responses include:

- `200` – Request completed successfully.
- `201` – Resource created successfully.
- `400` – Invalid request data.
- `401` – Authentication required or invalid session.
- `403` – The user does not have permission.
- `404` – Requested resource was not found.
- `409` – Conflicting account information, such as an existing email.
- `500` – Unexpected server or database error.

Error responses generally include an `error` message in JSON format.

## Design Choices

### Design Theme and Branding

The application uses a clean, accessible interface intended to make discovering and managing local services straightforward.

**Color Palette**

- Primary: `#1C398E`
- Secondary: `#7073CF`
- Accent: `#B5BDF7`
- Background: `#F8FAFC`
- Text: `#1F2937`

**Typography**

- Primary font: DM Sans
- Fallback: sans-serif

### Reusable Components

The application uses reusable components to keep the interface consistent and maintainable. These include:

- Header
- Footer
- NavLinks
- SearchBar
- FilterBar
- ServiceCard
- BookingCard
- ProviderCard
- LoginForm
- RegisterForm
- DashboardStats
- BookingForm

## Known Issues and Future Opportunities

The current application is an MVP, and the following areas provide opportunities for further development:

1. **Booking management:** Add more complete booking history and clearer status updates for customers and providers.
2. **Notifications:** Introduce notifications when a booking is created, accepted, rejected, or completed.
3. **Search and filtering:** Improve service discovery with additional filters such as location, price, and provider ratings.
4. **User experience:** Continue improving mobile responsiveness, loading indicators, and error feedback across the application.
5. **Provider trust:** Consider provider verification, customer reviews, and service ratings.
6. **Testing:** Expand automated tests for authentication, API endpoints, booking operations, and form validation.
7. **Deployment:** Continue improving production deployment, environment configuration, and monitoring.
8. **Booking API access control:** Restrict `GET /api/bookings` without `?mine=true` so that users cannot retrieve other customers' bookings.

These are improvement opportunities, not claims that the features are currently implemented.

## Security Notes

- Never commit `.env.local` or production secrets.
- Use a strong, randomly generated `AUTH_SECRET`.
- Passwords are hashed using bcryptjs.
- Protected operations verify authentication and user roles.
- Providers can only modify or delete their own service listings.
- Customers can only cancel their own bookings.
