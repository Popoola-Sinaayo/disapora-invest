# Diaspora Invest - Landing Page

A professional, high-converting landing page for Diaspora Invest, helping Nigerians in the diaspora discover verified business and investment opportunities in Nigeria.

## 🚀 Features

- **Modern Design**: Clean, professional layout with Nigerian-inspired color scheme
- **Mobile-First**: Fully responsive design optimized for all devices
- **High Conversion**: Strategic CTAs and trust-building elements
- **SEO Optimized**: Complete meta tags, Open Graph, and Twitter cards
- **Performance**: Built with Next.js 16 and optimized for speed

## 🎨 Design

- **Color Palette**: 
  - Primary Green: `#0E7A0D`
  - Secondary Gold: `#E8B23A`
  - White: `#FFFFFF`
- **Typography**: Inter & Poppins fonts
- **Animations**: Subtle fade-in effects and hover transitions

## 📱 Sections

1. **Navbar** - Fixed navigation with booking CTA
2. **Hero** - Compelling headline with dual CTAs
3. **How It Works** - 3-step process explanation
4. **Featured Opportunities** - Sample investment cards
5. **Services** - Core service offerings
6. **Trust Section** - Trust indicators and testimonials
7. **About** - Company mission and stats
8. **CTA Section** - Final conversion section
9. **Footer** - Links and contact information

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Fonts**: Inter & Poppins (Google Fonts)
- **Deployment**: Vercel-ready

## ⚙️ Configuration

### Booking Link
Update the booking link in `/lib/constants.ts`:

```typescript
export const BOOKING_LINK = "https://your-booking-link.com";
```

### Company Information
Modify company details in `/lib/constants.ts`:

```typescript
export const COMPANY_NAME = "Diaspora Invest";
export const EMAIL = "hello@diasporainvest.com";
export const PHONE = "+1 (555) 123-4567";
```

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Start production server**:
   ```bash
   npm start
   ```

## 📁 Project Structure

```
diaspora-invest/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── SectionWrapper.tsx
│   ├── HowItWorks.tsx
│   ├── FeaturedOpportunities.tsx
│   ├── Services.tsx
│   ├── TrustSection.tsx
│   ├── AboutSection.tsx
│   └── CTASection.tsx
├── lib/
│   └── constants.ts
└── public/
    └── (static assets)
```

## 🎯 Conversion Optimization

- **Multiple CTAs**: Strategic placement of booking buttons
- **Trust Signals**: Verified badges, testimonials, and statistics
- **Social Proof**: Client testimonials and success metrics
- **Clear Value Prop**: Compelling headlines and benefit-focused copy
- **Mobile Optimization**: Touch-friendly buttons and responsive design

## 📈 Performance

- **Lighthouse Score**: Optimized for 90+ scores
- **Core Web Vitals**: Fast loading and smooth interactions
- **SEO**: Complete meta tags and structured data
- **Accessibility**: WCAG compliant design

## 🔧 Customization

### Colors
Update the color palette in `/lib/constants.ts`:

```typescript
export const COLORS = {
  primary: "#0E7A0D",    // Green
  secondary: "#E8B23A",   // Gold
  white: "#FFFFFF",
  // ... other colors
};
```

### Content
- Update section content in individual component files
- Modify testimonials in `TrustSection.tsx`
- Update opportunities in `FeaturedOpportunities.tsx`

## 📞 Support

For questions or support, contact:
- Email: hello@diasporainvest.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ for the Nigerian diaspora community.