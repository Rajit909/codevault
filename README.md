# ☁️ CloudVault — Production-Ready File Storage Platform

A full-stack Google Drive alternative built with **Next.js 15**, **PostgreSQL**, **Prisma ORM**, **NextAuth v5**, and **AWS S3**.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Database | PostgreSQL (via Prisma ORM) |
| Auth | NextAuth v5 (Credentials + Google + GitHub) |
| Storage | AWS S3 (presigned URLs) |
| Styling | Tailwind CSS + CSS Variables |
| Deployment | Docker / Vercel |

---

## 📦 Features

- **Authentication** — Email/password, Google OAuth, GitHub OAuth
- **File Management** — Upload, download, star, trash, restore, permanently delete
- **Folder System** — Create nested folders, organize files
- **Code Snippets** — Store & share code with language tagging + clipboard copy
- **File Sharing** — Generate shareable links with permission levels and expiry times
- **File Preview** — In-app preview for images and code files
- **Storage Tracker** — Real-time storage usage with per-type breakdown
- **Search & Sort** — Full-text search, sort by date/name/size
- **Grid & List Views** — Toggle between grid and list layouts

---

## ⚙️ Setup

### 1. Clone & Install
```bash
git clone https://github.com/your-username/cloudvault
cd cloudvault
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Fill in your `.env`:
```env
# PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/cloudvault"

# NextAuth (generate with: openssl rand -base64 32)
AUTH_SECRET="your-secret"
NEXTAUTH_URL="http://localhost:3000"

# OAuth (optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""

# AWS S3
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID=""
AWS_SECRET_ACCESS_KEY=""
S3_BUCKET_NAME="cloudvault-files"
```

### 3. Database Setup
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🐳 Docker (Production)

```bash
# Start PostgreSQL + app
docker-compose up -d

# Run migrations
docker-compose exec app npx prisma migrate deploy
```

---

## ☁️ AWS S3 Setup

1. Create an S3 bucket in your AWS Console
2. Enable **CORS** on the bucket:
```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
    "AllowedOrigins": ["http://localhost:3000", "https://yourdomain.com"],
    "ExposeHeaders": []
  }
]
```
3. Create an IAM user with `s3:PutObject`, `s3:GetObject`, `s3:DeleteObject` permissions
4. Add the credentials to `.env`

---

## 🗂️ Project Structure

```
cloudvault/
├── app/
│   ├── api/
│   │   ├── auth/         # NextAuth + registration
│   │   ├── files/        # File CRUD + list
│   │   ├── folders/      # Folder CRUD
│   │   ├── snippets/     # Code snippets CRUD
│   │   ├── share/        # Share link generation
│   │   ├── storage/      # Storage stats
│   │   └── upload/       # S3 presigned URL
│   ├── dashboard/        # Protected routes
│   │   ├── page.tsx      # Main file manager
│   │   ├── starred/
│   │   ├── code/
│   │   ├── trash/
│   │   ├── shared/
│   │   ├── folders/
│   │   └── settings/
│   ├── login/            # Auth page
│   ├── share/[token]/    # Public share page
│   └── page.tsx          # Landing page
├── components/
│   ├── Sidebar.tsx
│   ├── FileCard.tsx
│   ├── FilePreview.tsx
│   ├── UploadZone.tsx
│   ├── SnippetModal.tsx
│   └── ShareModal.tsx
├── lib/
│   ├── auth.ts           # NextAuth config
│   ├── prisma.ts         # Prisma singleton
│   ├── s3.ts             # AWS S3 helpers
│   └── utils.ts          # Utilities
├── prisma/
│   └── schema.prisma     # Database schema
├── Dockerfile
├── docker-compose.yml
└── .env.example
```

---

## 🔐 Security

- All API routes are protected with `auth()` session checks
- Files use S3 presigned URLs (never exposed directly)
- Passwords are hashed with bcrypt (12 rounds)
- CSRF protection via NextAuth
- Middleware enforces auth on all dashboard routes

---

## 📈 Deployment (Vercel)

```bash
vercel deploy
```

Set all environment variables in the Vercel dashboard. Use [Neon](https://neon.tech) or [Supabase](https://supabase.com) for managed PostgreSQL.

---

## 📄 License

MIT
