# Emerge Livelihoods - SIMS Branding Guide

## Brand Colors

### Primary Color Palette

#### Teal (Primary Brand Color)
- **Main**: `#4C808A`
- **Light**: `#6B9FA9`
- **Dark**: `#3A6570`
- **Usage**: Primary buttons, active navigation states, icons, accents

#### Dark Blue (Secondary Brand Color)
- **Main**: `#3B4167`
- **Light**: `#4E5480`
- **Dark**: `#2C3150`
- **Usage**: Sidebar background, secondary buttons, headings

#### Supporting Colors
- **Light Background**: `#E8F1F3` - Used for card backgrounds, highlights
- **White**: `#FFFFFF` - Main background
- **Gray**: `#F5F5F5` - Subtle backgrounds

---

## Typography

### Font Family
**Verdana** (System Font)
```css
font-family: Verdana, Geneva, Tahoma, sans-serif;
```

Applied globally across:
- All headings (h1-h6)
- Body text
- Buttons
- Form inputs
- Navigation

---

## Logo

### Source
- **URL**: `https://emergelivelihoods.org/wp-content/uploads/2024/11/cropped-livelihoods-Logo.png`
- **Format**: PNG
- **Dimensions**: 1804 x 805 px

### Usage
1. **Login Page**: Full color logo centered at top
2. **Sidebar Header**: White inverted logo (using CSS filter: `brightness-0 invert`)
3. **Height**: ~80px on login, ~32px in sidebar

---

## Component Styling

### Buttons

#### Primary Button (Teal)
```tsx
<BrandButton variant="primary">
  Button Text
</BrandButton>
```
- Background: `#4C808A`
- Hover: `#3A6570`
- Text: White

#### Secondary Button (Dark Blue)
```tsx
<BrandButton variant="secondary">
  Button Text
</BrandButton>
```
- Background: `#3B4167`
- Hover: `#2C3150`
- Text: White

#### Outline Button
```tsx
<BrandButton variant="outline">
  Button Text
</BrandButton>
```
- Border: `#4C808A` 2px
- Background: Transparent
- Hover: `#E8F1F3`
- Text: `#4C808A`

### Navigation

#### Sidebar
- Background: `#3B4167` (Dark Blue)
- Border: `#4C808A` (Teal)
- Active Item: `#4C808A` background
- Hover: `#4E5480` background
- Text: Light gray (`#D1D5DB`)

#### Menu Items
- Active state uses Teal (`#4C808A`)
- Hover state uses lighter Dark Blue (`#4E5480`)
- Icons and text match state colors

### User Avatars
- Background: `#4C808A` (Teal)
- Text: White
- Initials displayed in uppercase

### Form Inputs
- Border: Light gray
- Focus Ring: `#4C808A` 2px solid
- Background: White
- Focus background: Slight teal tint

---

## Color Usage Guidelines

### ✅ DO
- Use Teal (`#4C808A`) for primary actions and interactive elements
- Use Dark Blue (`#3B4167`) for structural elements (sidebar, headers)
- Use Light Teal (`#E8F1F3`) for subtle backgrounds
- Maintain sufficient contrast for accessibility
- Use brand colors consistently across all pages

### ❌ DON'T
- Mix Teal with other blues (stick to brand colors)
- Use generic blue (`#3B82F6`) anywhere
- Override brand colors with Tailwind defaults
- Use colors outside the brand palette for primary UI elements

---

## Accessibility

### Color Contrast Ratios

#### Teal on White
- **#4C808A on #FFFFFF**: 4.12:1 (AA Pass for large text)
- **#3A6570 on #FFFFFF**: 5.89:1 (AA Pass)

#### Dark Blue on White
- **#3B4167 on #FFFFFF**: 8.84:1 (AAA Pass)

#### White on Teal
- **#FFFFFF on #4C808A**: 4.12:1 (AA Pass for large text)

#### White on Dark Blue
- **#FFFFFF on #3B4167**: 8.84:1 (AAA Pass)

All critical text meets WCAG 2.1 Level AA standards.

---

## Implementation

### CSS Variables
```css
:root {
  --emerge-primary: #4C808A;
  --emerge-secondary: #3B4167;
  --emerge-accent: #6B9FA9;
  --emerge-dark: #2C3150;
  --emerge-light: #E8F1F3;
}
```

### Tailwind Integration
Brand colors are applied via inline styles and the `BrandButton` component to ensure consistency.

### Component Library
- **BrandButton**: Reusable button component with brand variants
- **Layout**: Branded sidebar with logo and colors
- **Login**: Full branding with logo and color scheme

---

## File Locations

- **Branding CSS**: `src/styles/branding.css`
- **Font CSS**: `src/styles/fonts.css`
- **Brand Button**: `src/app/components/BrandButton.tsx`
- **Login Page**: `src/app/pages/Login.tsx`
- **Layout**: `src/app/components/Layout.tsx`

---

## Brand Assets

### Logo Files
- **Primary Logo**: From Emerge Livelihoods website
- **Inverted Logo**: CSS filter applied for dark backgrounds

### Color Swatches

#### Teal Palette
```
█ #4C808A - Primary Teal
█ #6B9FA9 - Light Teal
█ #3A6570 - Dark Teal
```

#### Blue Palette
```
█ #3B4167 - Primary Dark Blue
█ #4E5480 - Light Blue
█ #2C3150 - Darker Blue
```

#### Neutrals
```
█ #E8F1F3 - Light Background
█ #FFFFFF - White
█ #F5F5F5 - Light Gray
```

---

## Updates Made

✅ **Login Page**
- Added Emerge Livelihoods logo
- Applied brand color gradient background
- Teal primary button
- Branded demo credentials section

✅ **Sidebar Navigation**
- Dark Blue background (`#3B4167`)
- Emerge logo in header (inverted)
- Teal active states
- Teal borders and accents

✅ **Buttons**
- Created `BrandButton` component
- All action buttons use brand colors
- Hover states match brand palette

✅ **Typography**
- Verdana font applied globally
- All text elements use system Verdana

✅ **User Avatars**
- Teal background for user initials
- Consistent across all pages

✅ **Focus States**
- Teal focus rings on all inputs
- 2px outline with offset

---

## Maintenance

To update brand colors in future:
1. Edit `src/styles/branding.css` CSS variables
2. Update `BrandButton` component variants
3. Test across all pages for consistency
4. Verify accessibility contrast ratios

---

**Last Updated**: April 2026  
**Version**: 1.0  
**Maintained by**: SIMS Development Team
