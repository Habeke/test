# English Course Landing Page

## Project Overview
A lightweight, customizable landing page for selling online English courses. Built with Next.js, React, TypeScript, and Tailwind CSS. Includes a built-in admin panel for easy content management.

## Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Data Storage**: JSON (file-based)
- **API**: Next.js API Routes

## Project Structure
```
├── app/
│   ├── api/courses/       # API endpoints (GET/POST course data)
│   ├── admin/             # Admin panel page
│   ├── components/        # React components (LandingPage, AdminPanel)
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout wrapper
│   └── page.tsx           # Home/landing page
├── data/
│   └── course.json        # Course data storage
├── public/                # Static assets
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS config
├── tsconfig.json          # TypeScript config
└── package.json           # Dependencies
```

## Key Features
1. **Landing Page** (`/`)
   - Hero section with title, subtitle, description
   - Course image
   - Features list
   - YouTube video embed
   - Student testimonials
   - CTA sections

2. **Admin Panel** (`/admin`)
   - 4 main tabs: Main Content, Features, Videos, Testimonials
   - Real-time editing with preview
   - Add/remove features with one click
   - YouTube URL support (auto-extract video ID)
   - Testimonial management
   - One-click save

3. **API Routes**
   - `GET /api/courses/get` - Fetch course data
   - `POST /api/courses/save` - Save course data to JSON

## Development
```bash
npm install          # Install dependencies
npm run dev         # Start dev server (http://localhost:3000)
npm run build       # Build for production
npm start           # Start production server
```

## Customization Points
- **Colors**: Edit `tailwind.config.js` (primary, secondary colors)
- **Fonts**: Modify `app/globals.css`
- **Layout**: Edit component files in `app/components/`
- **Data Structure**: Check `data/course.json` for current schema

## Deployment
- **Vercel**: Recommended (automatic deployment from git)
- **Netlify**: Supported
- **Traditional Node.js hosting**: Works with any provider

## Future Enhancements
- Stripe/PayPal payment integration
- Email notifications
- Analytics tracking
- Database storage (Firebase, MongoDB)
- Multi-course support
- User accounts/authentication
