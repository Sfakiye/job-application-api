# New Component Plan

## Options Considered

### 1. express-rate-limit

- **What it does:** Limits the number of requests a client can make within a specific time period. For example, it can allow 100 requests every 15 minutes.
- **How it would fit my Job Application API:** I can use it to protect my API endpoints from excessive requests, spam, and potential abuse. It would help protect routes such as `/api/v1/companies`, `/api/v1/applications`, and `/api/v1/contacts`.
- **Pros:**
  - Easy to install and configure.
  - Works as Express middleware.
  - Helps prevent excessive API requests.
  - Does not require an external service or account.
  - Can be applied to all API routes or selected endpoints.
- **Cons:**
  - Legitimate users could be temporarily blocked if they make too many requests.
  - Requests from multiple users sharing the same IP address could count toward the same limit.
  - The default in-memory storage is not ideal for multiple server instances.

### 2. Nodemailer

- **What it does:** Allows a Node.js application to send emails through an email service.
- **How it would fit my Job Application API:** I could use it to send email notifications when an application's status changes, or send reminders to users about following up with recruiters and contacts.
- **Pros:**
  - Improves communication with users.
  - Makes application tracking more useful.
  - Supports automated notifications.
  - Can be tested using a service such as Ethereal.
- **Cons:**
  - Requires email configuration and credentials.
  - Email delivery can fail.
  - Credentials must be stored securely.
  - Requires additional implementation and testing time.

### 3. In-memory caching (node-cache)

- **What it does:** Stores frequently requested data in memory so the application can return it without querying the database every time.
- **How it would fit my Job Application API:** I could cache the results of GET requests, such as retrieving companies, to reduce repeated Firestore database queries.
- **Pros:**
  - Can improve response times.
  - Reduces repeated database requests.
  - Easy to install and use.
  - Could reduce Firestore usage.
- **Cons:**
  - Cached information can become outdated.
  - Cache entries must be cleared or updated when records change.
  - In-memory data is lost when the server restarts.
  - Multiple server instances would not automatically share the same cache.

### 4. node-cron

- **What it does:** Allows a Node.js application to execute tasks automatically at scheduled times.
- **How it would fit my Job Application API:** I could use it to automatically archive applications that have not been updated for 60 days or send users weekly application summaries.
- **Pros:**
  - Automates repetitive tasks.
  - Can help users keep their application records organized.
  - Supports scheduled jobs.
- **Cons:**
  - Requires additional scheduling logic.
  - Incorrect scheduling could affect application records.
  - Tasks could run more than once if multiple server instances are running.
  - Needs additional testing and monitoring.

## Decision

- **Chosen component:** express-rate-limit.
- **Why I chose it over the others:** I chose express-rate-limit because it improves the security and reliability of my API by controlling how frequently clients can send requests. It is also straightforward to integrate with my existing Express application. Compared with Nodemailer, caching, and node-cron, it requires less configuration and is more realistic to complete within the time remaining for my capstone project.

## Implementation Plan

1. **Packages to install:**
   - `express-rate-limit`

2. **Where it goes in my code (which file/layer):**
   - I will create a rate-limiting middleware in `src/api/v1/middleware/rateLimiter.ts`.
   - I will configure the middleware in `src/app.ts` so that it protects my API routes.
   - I will configure an appropriate request limit and response message.

3. **Which endpoints it affects:**
   - `GET /api/v1/companies`
   - `POST /api/v1/companies`
   - `PUT /api/v1/companies/:id`
   - `DELETE /api/v1/companies/:id`
   - Application endpoints under `/api/v1/applications`.
   - Contact endpoints under `/api/v1/contacts`.

4. **How I will test it:**
   - Test that normal requests within the configured limit are successful.
   - Test that requests exceeding the configured limit return HTTP 429 (Too Many Requests).
   - Test that the rate limiter does not interfere with normal API functionality.
   - Use Jest and Supertest to test the middleware and API responses.

## Risks and Challenges

- A legitimate user could be temporarily blocked after making too many requests.
- Multiple users sharing the same IP address could reach the limit sooner than expected.
- An overly restrictive request limit could negatively affect the user experience.
- I will need to configure the limit carefully and provide a clear error response when the limit is exceeded.
- The default in-memory rate-limit store may not be suitable if the application later runs across multiple server instances.