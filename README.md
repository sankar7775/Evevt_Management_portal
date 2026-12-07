# EventHub — Event Management & Registration Portal

A responsive event registration website built with **HTML, CSS and vanilla JavaScript**. It includes a dynamic event catalogue, validated registration form, unique registration IDs, browser-based demo storage, admin dashboard and persistent light/dark theme.

## Features

- Responsive navigation and event cards
- Search events and filter by category
- Registration form with name, email, phone and event validation
- Unique registration ID after successful registration
- Registration records with date and time
- Demo admin login and registrations dashboard
- Light/dark theme saved in `localStorage`
- No build tools or package installation required

## Project structure

```text
event-management-portal/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── events.js
│   ├── app.js
│   └── admin.js
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code **Live Server** extension.
4. Browse events and submit a test registration.
5. Open the Admin section and sign in with the demo password below.

## Demo administrator

- Password: `EventHub@123`

This is a demonstration-only login, not production authentication. Registration data is stored in the current browser's `localStorage`. It is not shared between devices or browsers. Do not use real personal information in the demo.

## Google Sheets + Apps Script integration

The project brief calls for Google Sheets as the database, connected through Google Apps Script. The current repository is a working frontend demo with local browser storage. To make registrations available centrally:

1. Create a Google Sheet with columns: `RegistrationID`, `Name`, `Email`, `Phone`, `Event`, `RegisteredAt`.
2. Open **Extensions → Apps Script** from the Sheet.
3. Add server-side handlers for registration and admin record retrieval. Validate all input on the server and generate the registration ID on the server after the row is saved.
4. Store the administrator secret in **Apps Script Project Settings → Script Properties**, not in frontend JavaScript.
5. Deploy as a Web App with access settings appropriate to your use case.
6. Add the deployed endpoint to a frontend configuration file and connect the registration and admin flows.
7. Test registration, duplicate submissions, invalid data, unauthorized admin access and record retrieval before publishing.

**Security note:** A password embedded in frontend JavaScript is visible to every visitor. The included demo login is only for local practice. For a public site, authenticate and authorize admin actions on the server. Avoid putting private participant data in a publicly readable sheet or endpoint.

## Publish with GitHub Pages

1. Open this repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then save.
5. Wait for the deployment status and open the Pages URL shown in Settings.

## Customization

- Edit the sample event list in `js/events.js`.
- Update colours and responsive styling in `css/style.css`.
- Change the demo password in `js/admin.js` only for local practice; do not treat it as secure production authentication.

---
Built as Project 1 from the Frontend Web Development project brief.