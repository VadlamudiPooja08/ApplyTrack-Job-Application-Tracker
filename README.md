# ApplyTrack — Job Application Tracker

A small full-stack MERN application for organising a job search. Users can record job opportunities, update their progress, search and filter applications, and see a status summary.

## Features
- Create, view, edit and delete job applications (CRUD).
- Track Wishlist, Applied, Interview, Offer and Rejected statuses.
- Search by company, job role or location; filter by status.
- Dashboard totals for all applications, applied roles, interviews and offers.
- Store applied date, location, job type, posting URL, contact email and notes.
- Server-side validation, API error handling and responsive interface.

## Technology stack
- Frontend: React 18, Vite, JavaScript, CSS.
- Backend: Node.js, Express.js.
- Database: MongoDB with Mongoose.
- Development/testing: npm, Node.js built-in test runner.

## Architecture
The React client calls REST endpoints exposed by Express. The API validates incoming data and uses Mongoose models to read and write application records in MongoDB.

```text
Browser (React + Vite :5173)
        | HTTP / JSON
        v
Express REST API (:5000)
        |
        v
MongoDB (job_application_tracker)
```

## Prerequisites
- Node.js 20 or later and npm.
- MongoDB Community Server running locally, or a MongoDB Atlas connection string.
- Git and a GitHub account for submission.

## Setup and run
1. Open a terminal in the project root (`job-application-tracker`).
2. Install dependencies:
   ```bash
   npm install
   npm run install:all
   ```
3. Configure the backend:
   - Copy `backend/.env.example` to `backend/.env`.
   - Set `MONGODB_URI` to your local MongoDB URI or Atlas connection string.
   - Keep `PORT=5000` and `CLIENT_URL=http://localhost:5173` unless you change the ports.
4. Configure the frontend (optional for local defaults): copy `frontend/.env.example` to `frontend/.env`.
5. Start MongoDB.
6. From the project root, run:
   ```bash
   npm run dev
   ```
7. Open `http://localhost:5173`. The API health endpoint is `http://localhost:5000/api/health`.

To run separately, use `npm run dev --prefix backend` and `npm run dev --prefix frontend` in two terminals.

## REST API
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API health check |
| GET | `/applications` | List applications; optional `search` and `status` query parameters |
| GET | `/applications/stats` | Status totals |
| GET | `/applications/:id` | Get one application |
| POST | `/applications` | Create an application |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |

Example create body:
```json
{
  "company": "Example Technologies",
  "role": "Junior Software Developer",
  "status": "Applied",
  "appliedDate": "2026-12-17",
  "location": "Hyderabad",
  "jobType": "Full-time",
  "jobUrl": "https://example.com/careers",
  "contactEmail": "careers@example.com",
  "notes": "Follow up next week"
}
```

## Testing and verification
Run backend validation tests:
```bash
npm test
```
The tests cover required company/role fields, trimming of input and allowed status values. Also manually verify the following after starting MongoDB and both servers:
- [ ] Health endpoint returns `{ "status": "ok" ... }`.
- [ ] Create a job application and confirm it appears in the table.
- [ ] Edit its role/status and confirm the updated values appear.
- [ ] Search by company, role and location; filter by each status.
- [ ] Delete an application and confirm it is removed.
- [ ] Submit without company or role and confirm validation blocks it.
- [ ] Refresh the page and confirm saved records remain in MongoDB.
- [ ] Check layout at mobile and desktop widths.

Known limitations: this assessment-sized version has no login or multi-user access control; anyone who can access the API can manage records. It does not send email reminders or scrape job postings.

## Code0 AI development experience — complete this using the required VS Code extension
The assessment asks for 3–5 real activities using Code0. Do not claim an activity unless you performed it in the extension and checked the result. Suggested activities to carry out and document:

1. **Understand the API structure:** Ask Code0 to explain the Express route → controller → Mongoose model flow. Independently check the explanation against `backend/src/routes/applicationRoutes.js`, `backend/src/controllers/applicationController.js` and `backend/src/models/Application.js`.
2. **Review form validation:** Ask Code0 to review required fields and status validation. Run `npm test` and try submitting invalid form data; record any changes you actually accepted.
3. **Review API error handling:** Ask Code0 to inspect the API's 400, 404 and 500 responses. Test a missing record ID and an invalid ID; record the observed response.
4. **Improve a React component:** Ask Code0 to review `ApplicationForm.jsx` for accessibility or maintainability. Review the proposed diff, keep only changes you understand, then run the frontend build.
5. **Test a workflow:** Ask Code0 to suggest test cases for create/edit/search/filter/delete. Execute them manually and record the actual outcome.

Fill in this evidence table with the date, prompt, suggestion, your verification and the final outcome after you complete each activity:

| Activity | Code0 prompt and assistance | What I independently verified | Final outcome |
|---|---|---|---|
| 1 | API structure | Reviewed Express routes,controllers and Mangoose model flow | Inspected route and controller code | API structure understood
| 2 | Form validation | Reviewed required fields and email validation | Added contactEmail validation and test | Validation test passed
| 3 | API error handling | Reviewed API error-handling recommendations | Existing validation tests passed; manual API error cases not yet verified | Partially verified
| 4 | React component | Reviewed ApplicationForm.jsx | Frontend production build completed successfully | Build successful
| 5 | Workflow testing | Reviewed create,edit,search,filter and delete test cases | Manually verified dashboard,filtering and persistence | Verified workflows

## Screenshots / demonstration
Capture screenshots after running the app locally. Recommended evidence: (1) dashboard with sample applications, (2) add/edit form, (3) filtered results, and (4) successful validation/error handling. Add the images here or include a short screen-recording link in your submission.

## GitHub submission
Create a **public** repository named `job-application-tracker`, then from this project folder run:
```bash
git init
git add .
git commit -m "Build ApplyTrack MERN job application tracker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/job-application-tracker.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username. Never commit `.env` files or database credentials.
