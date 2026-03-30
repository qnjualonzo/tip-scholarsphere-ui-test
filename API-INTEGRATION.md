# Frontend API Integration

This frontend is aligned with the backend contract in `qnjualonzo/tip-scholarsphere-test`.

## API Configuration

The frontend reads the backend URL from `VITE_API_BASE_URL`.

- Default (if env is not set): `http://localhost:8000`
- Config source: `src/config/config.js`

Create `.env` (or `.env.local`) in the frontend root:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## Endpoints Used

| Purpose | Method | Endpoint |
|---------|--------|----------|
| Login | POST | `/auth/login` |
| Sign Up | POST | `/auth/signup` |
| Get Current User | GET | `/auth/me` |

## Signup Payload (Backend-Compatible)

`/auth/signup` accepts only:

```json
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

## Auth Behavior

- JWT token is stored in `localStorage` as `authToken`.
- User info is stored in `localStorage` as `user`.
- API requests include `Authorization: Bearer <token>` when token exists.

## Important Backend Notes

- In this backend, `/lookups/*` endpoints require authentication.
- Signup is intentionally independent from lookups to avoid unauthenticated failures.

## Quick Test

1. Run backend (`http://localhost:8000`) and confirm `/docs` loads.
2. Run frontend: `npm run dev`
3. Sign up a new user.
4. Log in with that user.
