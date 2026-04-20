# SARASWATI CLINIC Website Specification

## Project Overview
- **Project Name**: Saraswati Clinic Website
- **Type**: Static medical clinic website (HTML/CSS/JS)
- **Core Functionality**: Professional clinic presence with appointment booking, services showcase, and contact capabilities
- **Target Users**: Patients seeking medical care in Ganpatipule, Maharashtra

---

## UI/UX Specification

### Layout Structure

**Pages (Single Page Application)**
1. Home (hero, highlights, services preview, testimonials, map)
2. About (clinic intro, doctor info, mission)
3. Services (detailed service cards)
4. Gallery (image grid with lightbox)
5. Contact (form, map, contact info)

**Page Sections**
- Sticky Navbar (60px height)
- Hero Section (100vh - 60px on mobile, 80vh on desktop)
- Content Sections (min-height: 100vh on mobile)
- Footer (auto height)

**Responsive Breakpoints**
- Mobile: 0 - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

### Visual Design

**Color Palette**
- Primary White: `#FFFFFF`
- Primary Blue: `#0077B6` (trust, medical)
- Light Blue: `#E3F2FD` (soft accents)
- Light Green: `#4CAF50` (health, growth)
- Soft Green: `#E8F5E9`
- Dark Text: `#1A1A2E`
- Gray Text: `#64748B`
- Light Gray: `#F8FAFC`

**Typography**
- Headings: "Poppins", sans-serif (weights: 500, 600, 700)
- Body: "Poppins", sans-serif (weights: 400, 500)
- Marathi: "Popat Marathi", system-ui fallback

**Font Sizes**
- H1: 48px (mobile: 32px)
- H2: 36px (mobile: 28px)
- H3: 24px (mobile: 20px)
- Body: 16px
- Small: 14px

**Spacing System**
- Section padding: 80px vertical (mobile: 60px)
- Container max-width: 1200px
- Grid gap: 30px
- Card padding: 30px

**Visual Effects**
- Box shadows: `0 4px 20px rgba(0, 119, 182, 0.08)`
- Card hover: translateY(-5px) with shadow increase
- Border radius: 12px (cards), 8px (buttons), 50% (avatars)
- Transitions: 0.3s ease

### Components

**Navbar**
- Logo (clinic name in English + Marathi)
- Navigation links (Home, About, Services, Gallery, Contact)
- Mobile hamburger menu (3-line icon)
- Active state: blue underline

**Hero Section**
- Full-width background (gradient overlay on light blue)
- Centered content
- Two CTA buttons: "Book Appointment" (blue), "Call Now" (outline)

**Service Cards**
- Icon (SVG/emoji)
- Title
- Short description
- Hover: lift effect

**Testimonial Cards**
- Star rating (5 stars, gold #FFD700)
- Review text
- Patient name
- Date

**Gallery**
- 3-column grid (mobile: 2 columns)
- Hover: scale + overlay
- Lightbox on click

**Contact Form**
- Floating labels
- Input fields: Name, Phone, Message
- Submit button (no backend, show success message)

**Floating Elements**
- WhatsApp button (fixed bottom-right, green)
- Call button (fixed bottom-left, blue)

**Footer**
- 4-column layout (mobile: stacked)
- Quick links
- Contact info
- Social icons
- Copyright

---

## Functionality Specification

### Core Features

1. **Smooth Scrolling Navigation**
   - Click nav links to scroll to section
   - Update URL hash

2. **Mobile Menu**
   - Hamburger toggle
   - Slide-in menu
   - Close on link click

3. **Service Cards Display**
   - 4 services with icons
   - Responsive grid

4. **Testimonials Carousel/Grid**
   - Display ratings and reviews
   - Star visualization

5. **Gallery Lightbox**
   - Click to open full-size
   - Close on X or overlay click

6. **Contact Form UI**
   - Field validation (required)
   - Success message on submit (no backend)

7. **Click-to-Call**
   - Phone number link with tel: protocol

8. **WhatsApp Integration**
   - Floating button links to wa.me
   - Pre-filled message

### Animations

- **Page Load**: Fade-in elements (staggered)
- **Scroll**: Sections fade-in on scroll (Intersection Observer)
- **Hover**: Buttons and cards lift
- **Mobile Menu**: Slide from right

---

## Acceptance Criteria

1. ✓ All 5 sections accessible via smooth scroll
2. ✓ Mobile menu works on all breakpoints
3. ✓ Gallery lightbox opens/closes correctly
4. ✓ Contact form shows validation and success message
5. ✓ WhatsApp button links to correct URL
6. ✓ Phone button uses tel: protocol
7. ✓ All sections responsive (no horizontal scroll)
8. ✓ Fonts load correctly (Poppins from Google Fonts)
9. ✓ No console errors
10. ✓ All external resources accessible

---

## File Structure

```
Saraswati clinic/
├── index.html
├── style.css
├── script.js
└── SPEC.md
```

---

## Content Data

### Clinic Information
- **Name**: SARASWATI CLINIC (सरस्वती क्लिनिक)
- **Rating**: 5.0 ⭐ (19 reviews)
- **Category**: Medical Clinic
- **Address**: Chandika Mandir Road, Ganpatipule, Maharashtra 415615, India
- **Phone**: +91 89759 73998

### Services
1. General Checkup - Regular health examinations
2. Consultation - Medical advice and diagnosis
3. Preventive Care - Health maintenance
4. Emergency Support - Urgent medical care

### Testimonials (Mock)
- "Excellent care and treatment" - Priya M.
- "Very knowledgeable doctor" - Rahul K.
- "Highly recommended" - Anita S.

### Map Location
- Google Maps embed code for Ganpatipule, Maharashtra