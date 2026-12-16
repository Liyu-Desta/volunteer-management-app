# Volunteer Management App

A mobile app that connects volunteers with volunteer opportunities. Admins create and manage
opportunities and users; volunteers sign up, browse opportunities and book them.

This was a **4-person university team project (May 2024)**, built by
[Liyu Desta](https://github.com/Liyu-Desta), [bistycodes](https://github.com/bistycodes),
[Lamrotibsa](https://github.com/Lamrotibsa) and [helinnatarekegn](https://github.com/helinnatarekegn).

## Features

- **Sign up and log in** with a JWT token; passwords are checked on the server.
- **Two roles:** admins and volunteers. Admin-only pages and API routes are protected by a role guard.
- **Admins** create, update and delete volunteer opportunities, see the list of users and can make
  another user an admin.
- **Volunteers** browse opportunities, book them, and see and edit their profile.

## How it is built

| Part | Choice |
| --- | --- |
| Mobile app | Flutter, with **Bloc** for state management and `go_router` for navigation |
| App structure | Layers: `presentation/` (screens, events, states), `Application/` (blocs), `Domain/` (models, repository interfaces), `Infrastructure/` (API calls, repository implementations) |
| Backend | NestJS (TypeScript) in [`Back-end/`](Back-end), with Passport JWT authentication and role guards |
| Database | MongoDB through Mongoose |

## Run it locally

You need Flutter, Node.js and MongoDB running on your computer.

```bash
# 1. Backend (http://localhost:3000)
cd Back-end
npm install
npm run start:dev      # uses mongodb://localhost:27017/Ankelba3 by default

# 2. App, in another terminal
cd ..
flutter pub get
flutter run
```

Optional settings for the backend: `MONGODB_URI` (database address) and `JWT_SECRET` (the key that signs
login tokens). Always set `JWT_SECRET` outside local development.

The app calls the API at `http://localhost:3000`, so run it on the web or desktop, or change that address
for an Android emulator (`http://10.0.2.2:3000`).

## Design

The screen designs are in [`Back-end/Ankelba Design.pdf`](Back-end/Ankelba%20Design.pdf).
