# 🚀 Deployment Guide

## Quick Deploy to Vercel (Recommended)

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Deploy:**
```bash
cd product-ai-bot
vercel
```

3. **Follow the prompts:**
- Set up and deploy
- Link to existing project or create new
- Deploy to production

### Option 2: Deploy via Vercel Dashboard

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit: AI Shopping Assistant"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Import to Vercel:**
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your GitHub repository
- Click "Deploy"

## Deploy to Other Platforms

### Netlify

1. **Build settings:**
```
Build command: npm run build
Publish directory: .next
```

2. **Deploy:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Docker

1. **Create Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

2. **Build and run:**
```bash
docker build -t ai-shopping-bot .
docker run -p 3000:3000 ai-shopping-bot
```

### AWS Amplify

1. **Connect repository:**
- Go to AWS Amplify Console
- Connect your GitHub repository
- Configure build settings

2. **Build settings:**
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

## Environment Variables

Currently, the app doesn't require environment variables, but for future enhancements:

### For Real API Integration

```env
# E-commerce APIs
AMAZON_API_KEY=your_key_here
EBAY_API_KEY=your_key_here
WALMART_API_KEY=your_key_here

# AI/ML Services
OPENAI_API_KEY=your_key_here

# Database
DATABASE_URL=your_database_url
```

## Build Commands

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Lint
```bash
npm run lint
```

## Performance Optimization

### 1. Image Optimization
Already configured with Next.js Image component:
- Automatic image optimization
- Lazy loading
- Responsive images
- WebP format support

### 2. Code Splitting
Next.js automatically splits code:
- Route-based splitting
- Component-level splitting
- Dynamic imports where needed

### 3. Caching Strategy
```javascript
// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Add caching headers
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|png)',
        locale: false,
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          }
        ],
      },
    ]
  },
}
```

## Monitoring & Analytics

### Add Vercel Analytics
```bash
npm install @vercel/analytics
```

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Add Google Analytics
```typescript
// app/layout.tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
```

## Security Best Practices

### 1. Environment Variables
- Never commit API keys
- Use `.env.local` for secrets
- Use Vercel's environment variables UI

### 2. API Rate Limiting
```typescript
// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Add rate limiting logic
  return NextResponse.next()
}
```

### 3. CORS Configuration
```typescript
// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'your-domain.com' },
        ],
      },
    ]
  },
}
```

## Database Integration (Future)

### Recommended Options

1. **Vercel Postgres**
```bash
npm install @vercel/postgres
```

2. **MongoDB Atlas**
```bash
npm install mongodb
```

3. **Supabase**
```bash
npm install @supabase/supabase-js
```

## CDN Configuration

### Vercel (Automatic)
- Global CDN included
- Automatic edge caching
- DDoS protection

### Cloudflare (Optional)
- Add Cloudflare in front of Vercel
- Additional caching layer
- Enhanced security

## Testing Before Deployment

### 1. Build Test
```bash
npm run build
```

### 2. Production Test Locally
```bash
npm run build
npm start
```

### 3. Lighthouse Audit
- Open Chrome DevTools
- Run Lighthouse audit
- Check Performance, Accessibility, SEO

### 4. Cross-Browser Testing
- Chrome
- Firefox
- Safari
- Edge

### 5. Mobile Testing
- iOS Safari
- Android Chrome
- Responsive design check

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test chat functionality
- [ ] Check category filtering
- [ ] Verify product display
- [ ] Test on mobile devices
- [ ] Check loading times
- [ ] Verify images load
- [ ] Test API endpoints
- [ ] Check error handling
- [ ] Monitor performance metrics

## Rollback Strategy

### Vercel
```bash
# List deployments
vercel ls

# Rollback to previous deployment
vercel rollback <deployment-url>
```

### Git-based
```bash
# Revert to previous commit
git revert HEAD
git push
```

## Scaling Considerations

### Current Capacity
- Handles 1000s of concurrent users
- Serverless architecture scales automatically
- No database bottlenecks (using mock data)

### Future Scaling
1. **Add Database Connection Pooling**
2. **Implement Redis Caching**
3. **Use CDN for Static Assets**
4. **Add Load Balancing**
5. **Implement API Rate Limiting**

## Cost Estimation

### Vercel (Hobby - Free)
- Unlimited deployments
- 100GB bandwidth/month
- Serverless functions included
- Perfect for this project

### Vercel (Pro - $20/month)
- Unlimited bandwidth
- Advanced analytics
- Team collaboration
- Priority support

## Support & Maintenance

### Monitoring
- Set up Vercel monitoring
- Configure error tracking (Sentry)
- Monitor API response times
- Track user analytics

### Updates
```bash
# Update dependencies
npm update

# Check for security issues
npm audit

# Fix security issues
npm audit fix
```

---

**Your AI Shopping Assistant is ready to deploy! 🚀**

Choose your preferred platform and follow the steps above. Vercel is recommended for the easiest deployment experience.
