# Akram Fahim — Software Engineer Portfolio

Production-quality personal developer portfolio for **Akram Fahim** (Software Engineering Undergraduate | Full-Stack Developer, Kandy, Sri Lanka), designed to showcase full-stack software engineering projects, technical skills, education, and freelance services.

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router v7
- **Animations & Icons:** Framer Motion (with `reducedMotion="user"`), Lucide React
- **Backend Contact Delivery:** Vercel Serverless Function (`/api/contact.js`) supporting Resend API or Nodemailer SMTP

## Project Structure

```text
d:\MyPortfolio\
├── api/
│   └── contact.js                 # Vercel Serverless Function for contact form delivery
├── public/
│   ├── favicon.svg                # Portfolio favicon
│   ├── resume.pdf                 # Downloadable resume PDF
│   └── images/                    # Drop real profile & project screenshots here
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx         # Sticky nav with scrollspy & mobile drawer
│   │   │   └── Footer.jsx         # Footer with quick links & social profiles
│   │   ├── projects/
│   │   │   └── ProjectPreview.jsx # Real screenshot renderer + bespoke UI fallbacks
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   ├── EducationSection.jsx
│   │   │   └── ContactSection.jsx
│   │   └── ui/
│   │       └── SectionHeading.jsx
│   ├── data/
│   │   ├── profile.js             # Personal info, bio, services, education, strengths
│   │   ├── skills.js              # Categorized skills & engineering practices
│   │   └── projects.js            # Project showcase & case study data
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── ProjectDetailPage.jsx  # Reusable case study view (/projects/:slug)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Getting Started Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   > Note: Because `/api/contact` is a Vercel Serverless Function, test the contact API locally using Vercel CLI (`vercel dev`) after configuring `.env.local` from `.env.example`.

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview the production build:**
   ```bash
   npm run preview
   ```

## Replacing Resume & Adding Real Screenshots

### Resume (`public/resume.pdf`)
- Place your original `resume.pdf` directly at `public/resume.pdf` (replacing the existing file). The **Download Resume** buttons in the Navbar and Hero automatically download `/resume.pdf` as `Akram_Fahim_Resume.pdf`.

### Profile Photo & Project Screenshots
1. Place your images in `public/images/`:
   - Profile photo: `public/images/profile.jpg`
   - Project screenshots: e.g. `public/images/projects/invoiceflow.png`, `pos-system.png`, `expense-manager.png`, `lumora.png`
2. Update `profileImage` in `src/data/profile.js`:
   ```js
   profileImage: '/images/profile.jpg',
   ```
3. Update `screenshot` for each project in `src/data/projects.js`:
   ```js
   screenshot: '/images/projects/invoiceflow.png',
   ```

## Contact Form Setup (`/api/contact`)

The serverless endpoint `api/contact.js` supports either **Resend** (recommended) or **SMTP via Nodemailer**:

- **Option A — Resend:**
  - `RESEND_API_KEY`: Your Resend API key
  - `CONTACT_FROM_EMAIL`: Verified sender (or `Portfolio Contact <onboarding@resend.dev>` for testing)
  - `CONTACT_TO_EMAIL`: `makram549430@gmail.com`

- **Option B — Nodemailer SMTP:**
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`

## Deploying to Vercel

1. **Create a GitHub Repository & Push Code:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/AkramFahim7/<your-portfolio-repo>.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Sign in at [vercel.com](https://vercel.com) and click **Add New → Project**.
   - Import your GitHub portfolio repository.
   - Framework Preset: **Vite** (Build Command: `npm run build`, Output Directory: `dist`).

3. **Configure Environment Variables in Vercel:**
   - Open **Project Settings → Environment Variables**.
   - Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` (or your `SMTP_*` variables).

4. **Deploy:**
   - Click **Deploy**. Vercel builds the Vite frontend and automatically deploys `api/contact.js` as a Serverless Function.

5. **Custom Domain (Optional):**
   - Go to **Project Settings → Domains**, add your domain, and configure the DNS `A` / `CNAME` records shown by Vercel.

