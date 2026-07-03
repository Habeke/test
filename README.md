# English Course Landing Page

Simple, customizable landing page for selling online English courses with an easy-to-use admin panel.

## Features

✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile  
✅ **Admin Panel** - Easy content management without coding  
✅ **YouTube Integration** - Add course preview videos via URL  
✅ **Image Management** - Update hero image and course visuals  
✅ **Features Section** - Showcase course features/benefits  
✅ **Testimonials** - Add student testimonials  
✅ **Tailwind CSS** - Modern, beautiful styling out of the box  

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The app will be available at:
- **Landing Page**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

### 3. Production Build
```bash
npm run build
npm start
```

## How to Use

### Landing Page
Visit `http://localhost:3000` to see your course landing page. The page displays:
- Hero section with course title, subtitle, and description
- Course features/benefits
- Hero image
- Price and enrollment button
- Course preview videos (YouTube)
- Student testimonials
- Call-to-action section

### Admin Panel
Visit `http://localhost:3000/admin` to manage your course content:

#### Main Content Tab
- Course title and subtitle
- Full description
- Hero image URL (paste any image link)
- Price and currency
- Button text

#### Features Tab
- Add/remove course features or benefits
- Simple click interface

#### Videos Tab
- Add YouTube videos by URL
- Supports full YouTube links or short forms
- Videos embedded directly on landing page

#### Testimonials Tab
- Add student testimonials
- Name and testimonial text
- Easy management

## File Structure

```
.
├── app/
│   ├── api/courses/          # API endpoints
│   │   ├── get/              # Fetch course data
│   │   └── save/             # Save course data
│   ├── admin/                # Admin panel
│   │   └── page.tsx
│   ├── components/           # React components
│   │   ├── AdminPanel.tsx
│   │   └── LandingPage.tsx
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Landing page
│   └── globals.css           # Global styles
├── data/
│   └── course.json           # Course data storage
├── public/                   # Static files
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Data Storage

Course data is stored in `data/course.json`. This file is created automatically when you first save changes in the admin panel.

Example structure:
```json
{
  "title": "Master English Online",
  "subtitle": "Learn English at Your Own Pace",
  "description": "Complete English course...",
  "heroImage": "https://example.com/image.jpg",
  "price": 99,
  "currency": "USD",
  "ctaButtonText": "Enroll Now",
  "features": ["Feature 1", "Feature 2"],
  "videos": [
    {
      "title": "Introduction",
      "youtubeUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    }
  ],
  "testimonials": [
    {
      "text": "Great course!",
      "author": "Student Name"
    }
  ]
}
```

## Customization

### Colors & Styling
Edit `tailwind.config.js` to change primary colors:
```js
colors: {
  primary: '#2563eb',    // Change this
  secondary: '#1e40af',  // Or this
}
```

### Font & Typography
Modify `app/globals.css` to use custom fonts

### Hero Image
In the admin panel, paste any image URL. Recommended:
- Size: 800x600px or larger
- Format: JPEG, PNG, WebP
- You can use images from Unsplash, Pexels, or your own server

### YouTube Videos
Supported URL formats:
- `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- `https://youtu.be/dQw4w9WgXcQ`
- `youtube.com/watch?v=dQw4w9WgXcQ`

## Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms
This is a Next.js app, so it works with:
- Netlify
- Heroku
- AWS
- DigitalOcean
- Any Node.js hosting

## Payment Integration

The landing page includes a buy modal but doesn't process payments by default. To add payments:

1. **Stripe**: Install `@stripe/stripe-js` and implement checkout
2. **PayPal**: Integrate PayPal SDK
3. **Gumroad**: Use Gumroad embed
4. **Lemon Squeezy**: Add Lemon Squeezy checkout

Example for Stripe integration (in `app/components/LandingPage.tsx`):
```typescript
const handleCheckout = async () => {
  const stripe = await loadStripe('pk_...')
  await stripe?.redirectToCheckout({ sessionId })
}
```

## Troubleshooting

### Admin panel says "Loading..."
- Make sure the dev server is running
- Check browser console for errors
- Try refreshing the page

### Images not showing
- Verify the image URL is correct
- Check if the image is publicly accessible
- Try with a different image URL

### Videos not embedding
- Use full YouTube URLs
- Make sure the video is public
- Check the URL format (see YouTube URLs section above)

## Support

For issues or questions:
1. Check the browser console (F12) for error messages
2. Review the data structure in `data/course.json`
3. Ensure all dependencies are installed: `npm install`

## License

MIT

---

**Ready to sell your English course? You're all set! 🚀**

Go to `/admin` and start customizing your landing page now.
