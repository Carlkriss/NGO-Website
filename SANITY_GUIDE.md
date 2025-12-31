# Sanity CMS Setup Guide

This project uses Sanity CMS for content management. All page content is managed through the Sanity Studio.

## Accessing Sanity Studio

1. **Local Development**: Navigate to `http://localhost:3000/studio` when running the dev server
2. **Production**: Navigate to `your-domain.com/studio`

## Content Structure

### 1. **Home Page** (Singleton)
Manage homepage content including:
- Hero section (title, subtitle, CTA, background image)
- About section
- Mission section with points
- How to Help options
- Impact statistics
- Call-to-action section

### 2. **About Page** (Singleton)
Configure:
- Hero section
- Organization story with image
- Core values (with icons)
- Impact statistics

### 3. **Programs**
Create multiple program entries with:
- Title and slug
- Short description
- Featured image
- Detailed body content

### 4. **What We Do** (Program Details)
Detailed program information:
- Program title and icon
- Full description
- Program image
- Beneficiaries count
- Impact statement
- List of activities
- Display order

### 5. **Gallery**
Upload images with:
- Title and description
- Category (Events, Programs, Community, Impact)
- Display order

### 6. **Testimonials**
Add testimonials featuring:
- Name and role
- Testimonial content
- Photo
- Rating (1-5)
- Featured flag (for homepage display)

### 7. **Blog Posts**
Create blog articles with:
- Title and slug
- Author name
- Publication date
- Excerpt
- Featured image
- Category
- Rich text body content
- Tags

### 8. **Volunteer Opportunities**
Post volunteer positions:
- Position title
- Description
- Requirements list
- Location
- Time commitment
- Category
- Active status toggle

### 9. **Team Members**
Add team member profiles:
- Name and role
- Photo
- Biography (rich text)

### 10. **Contact Information** (Singleton)
Configure:
- Email and phone
- Physical address
- Social media links (Facebook, Twitter, Instagram, LinkedIn)
- Office hours

### 11. **Donate Page** (Singleton)
Set up donation page:
- Hero section
- Donation methods with icons and details
- Impact areas with suggested amounts
- Bank account details

## Getting Started

### Step 1: Set Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

### Step 2: Access Studio

1. Run `npm run dev`
2. Navigate to `http://localhost:3000/studio`
3. Log in with your Sanity account

### Step 3: Add Content

1. Start with **singleton** documents (Home, About, Contact, Donate)
2. Add **Programs** and **What We Do** entries
3. Upload **Gallery** images
4. Add **Team** members
5. Create **Blog** posts
6. Add **Testimonials**
7. Post **Volunteer** opportunities

## Content Tips

### Images
- Use high-quality images (recommended minimum: 1200px width)
- Enable hotspot for better cropping control
- Compress images before uploading for faster load times

### Slugs
- Auto-generated from titles
- Used for URL routing
- Can be manually edited if needed

### Rich Text (Body Content)
- Supports headings, lists, links, and more
- Can embed images within content
- Use for detailed, formatted content

### Display Order
- Use numbers (1, 2, 3...) to control display order
- Lower numbers appear first
- Leave gaps (10, 20, 30) to easily insert items later

## Querying Content in Pages

Content is fetched using GROQ queries defined in `lib/sanity.queries.ts`.

Example usage:

```typescript
import { client } from "@/lib/sanity.client";
import { homeQuery } from "@/lib/sanity.queries";

export default async function Home() {
  const homeData = await client.fetch(homeQuery);
  
  return (
    <div>
      <h1>{homeData.heroTitle}</h1>
      <p>{homeData.heroSubtitle}</p>
    </div>
  );
}
```

## TypeScript Types

All Sanity data types are defined in `lib/sanity.types.ts` for type safety.

## Need Help?

- [Sanity Documentation](https://www.sanity.io/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Sanity Image URLs](https://www.sanity.io/docs/image-url)

## Deployment Checklist

Before deploying:
1. ✅ Add all singleton content (Home, About, Contact, Donate)
2. ✅ Create at least 3-5 programs
3. ✅ Add team members
4. ✅ Upload gallery images
5. ✅ Add at least 3 testimonials
6. ✅ Set featured testimonials for homepage
7. ✅ Configure contact information
8. ✅ Add donation details
9. ✅ Test all content appears on respective pages
10. ✅ Deploy Sanity dataset to production

## Maintenance

Regular content updates:
- **Weekly**: Add new blog posts and gallery images
- **Monthly**: Update testimonials and impact statistics
- **As needed**: Update program information and volunteer opportunities
- **Quarterly**: Review and update team member information
