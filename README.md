# ITOK Barber & Salon — Frontend

Responsive React + Vite + Tailwind CSS frontend.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```

## Included
- Home page with hero, benefits, service price list, featured hairstylists, and location map
- Hairstylist directory with service selection and booking modal
- Login and registration pages
- Customer registration and hairstylist application form
- Responsive navigation and mobile layout

## Backend integration
The frontend talks to the ITOK Express API (MySQL). Start the backend first, then copy `.env.example` to `.env` and set `VITE_API_URL` if the API is not on `http://localhost:5000`. The backend `CLIENT_URL` must match the frontend origin.

Connected: customer and hairstylist registration, sign in / sign out (all roles), service price list, hairstylist directory, booked times, and customer booking.

Not built yet: admin and hairstylist dashboards, booking history page, photos and CV upload.

The hero photograph is a remote Unsplash image. Replace it and the map and contact details with real assets before production.
