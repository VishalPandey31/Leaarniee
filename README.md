# Learniee — Parent Dashboard

A full-stack ed-tech dashboard built with **Next.js 15 (App Router)**, allowing parents to sign up, log in, and discover the best courses for their children.

---

## What I Built

### 1. Authentication
- **Sign-up** with name, email, password (bcrypt hashed, min 6 chars, duplicate email check)
- **Login** with JWT (signed with HS256, 7-day expiry, stored as `httpOnly` cookie)
- **Protected route** — `/dashboard` is guarded by Next.js middleware; unauthenticated users are redirected to `/login`
- **Logout** via POST to `/api/auth/logout` which clears the auth cookie

### 2. Parent Dashboard
- Personalized greeting based on time of day (morning / afternoon / evening)
- Displays logged-in user's name, email and initials avatar
- Summary stats: total courses, subjects, teachers, grade range

### 3. Course Search & Filtering
- **Full-text search** by course name or subject (debounced 400ms)
- **Filters** (all combinable):
  - Grade (1–12)
  - Subject (Math, Science, English, Coding, Art, Hindi, Social Studies)
  - Max Price
  - Minimum Teacher Rating
- **Sorting**: Default, Price Low→High, Price High→Low, Top Rated
- **"Load More"** pagination (9 courses per page)
- **Empty state** with clear-filters shortcut

---

## Where Data Is Stored

All data lives in a **local JSON file** at `data/db.json`. No external database is required.

**Example user row:**
```json
{
  "id": 1,
  "name": "Vishal Pandey",
  "email": "vishal@example.com",
  "password": "$2b$12$<bcrypt-hash>",
  "created_at": "2026-08-17T18:13:07.268Z"
}
```

**20 seed courses** are pre-loaded (Math, Science, English, Coding, Art, Hindi, Social Studies — Grades 1–12).

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + custom CSS utilities |
| Auth | JWT (`jose`) + bcrypt (`bcryptjs`) |
| Storage | Local JSON file (`data/db.json`) |
| Runtime | Node.js (no external DB needed) |

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

Create a `.env.local` file in the root:
```env
JWT_SECRET=your-secret-key-here
```

---

## What I'd Improve With More Time

1. **Persistent DB** — Replace `db.json` with PostgreSQL or PlanetScale for multi-user production use
2. **Course detail page** — Click a course card to see full syllabus, trial lesson, and reviews
3. **Bookmarks / Wishlist** — Let parents save courses for later
4. **Email verification** — OTP on signup to prevent fake accounts
5. **Rate limiting** — Prevent brute-force login attempts on `/api/auth/login`
6. **Mobile-first responsive** — Full responsive grid for all screen sizes
7. **Deployed link** — Vercel deployment (blocked by `fs` usage in JSON DB; would migrate to Vercel KV or Postgres)

---

## Project Structure

```
learniee/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx       # Login page
│   │   └── signup/page.tsx      # Signup page
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts   # POST /api/auth/login
│   │   │   ├── signup/route.ts  # POST /api/auth/signup
│   │   │   └── logout/route.ts  # POST /api/auth/logout
│   │   └── courses/route.ts     # GET /api/courses (search + filter + paginate)
│   ├── dashboard/page.tsx       # Protected dashboard (Server Component)
│   └── page.tsx                 # Redirects / → /login
├── components/
│   ├── DashboardNav.tsx         # Sticky glass navbar (Client Component)
│   ├── CourseSearch.tsx         # Filter + search UI (Client Component)
│   └── CourseCard.tsx           # Individual course card
├── lib/
│   ├── auth.ts                  # JWT sign/verify, cookie helpers
│   ├── jsondb.ts                # JSON file DB (read/write/search)
│   └── db.ts                    # DB path config
├── middleware.ts                 # Route protection + auth redirect
└── data/db.json                 # Users + courses data
```
