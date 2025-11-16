# E-Katha BBMP Application - Design Guidelines

## Design Approach

**Selected Approach:** Material Design System with government service customization
**Justification:** Government service applications require clear hierarchy, strong accessibility, and trustworthy visual language. Material Design provides proven patterns for form interactions and status feedback.

**Design Principles:**
- Official and trustworthy aesthetic appropriate for government services
- Clear visual feedback for voice recognition states
- Progressive disclosure through step-by-step flow
- High accessibility for diverse user base
- Mobile-first responsive design

---

## Core Design Elements

### Typography
- **Primary Font:** Inter or Roboto (Google Fonts)
- **Headings:** 
  - H1: 2.5rem (40px) font-semibold - Main title
  - H2: 1.875rem (30px) font-semibold - Section headers
  - H3: 1.5rem (24px) font-medium - Subsections
- **Body:** 1rem (16px) font-normal - Standard text
- **Labels:** 0.875rem (14px) font-medium - Form labels, captions
- **Micro-copy:** 0.75rem (12px) - Helper text, validation messages

### Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, gap-2
- Standard spacing: p-4, m-4, gap-4
- Section spacing: p-8, py-12, gap-8
- Major breaks: py-16

**Container Strategy:**
- Main content: max-w-2xl (672px) - Optimal for form readability
- PDF preview: max-w-4xl (896px) - Document viewing
- Mobile: Full width with px-4 padding

---

## Component Library

### Core Layout
**Header:**
- BBMP logo (left aligned, h-12 to h-16)
- Application title "e-Katha Generator"
- Clean, minimal design with border-b

**Main Content Area:**
- Centered container with generous whitespace
- Card-based design with rounded-lg and shadow-md
- Clear visual separation between steps

### Voice Recording Interface
**Recording Button (Primary Interaction):**
- Large circular button (w-20 h-20 or w-24 h-24)
- Microphone icon from Heroicons
- Clear visual states:
  - Idle: Solid fill with microphone icon
  - Recording: Pulsing animation with red accent
  - Processing: Spinner animation
- Text label below button indicating current state

**Speech Display Card:**
- Real-time transcription display with p-6 padding
- Monospace or sans-serif font for clarity
- Question text above (font-semibold)
- Recognized speech below in larger text
- Edit button for corrections (text-sm)

### Form Components
**Question Flow:**
- One question visible at a time
- Question number indicator (Step 1 of 4)
- Clear question text in H3 size
- Voice input + manual text fallback
- "Next" button to proceed (only after input captured)

**Input Fields (Manual Entry Option):**
- Labeled text inputs with border-2
- Focus states with ring effect
- Validation feedback inline
- Helper text below in text-sm

**Progress Indicator:**
- Step counter or progress bar
- Shows: Name → Phone → Property ID → Address
- Completed steps with checkmark icons

### PDF Preview Section
**Preview Card:**
- White background with shadow-lg (simulating paper)
- BBMP header with logo
- Document title "e-Katha Certificate"
- Grid layout for property details (2-column on desktop)
- Generated Katha number prominently displayed
- Timestamp of generation

**Download Button:**
- Primary action button with download icon
- Full width on mobile, inline on desktop
- Green/success tone for positive action

### Status & Feedback
**Voice Recognition Feedback:**
- Animated waveform or pulsing indicator while listening
- "Listening..." state with animated dots
- Success checkmark when input captured
- Error states with retry option

**Alerts/Notifications:**
- Toast notifications for success/error
- Inline validation messages
- Clear error recovery paths

### Navigation
**Action Buttons:**
- Primary: Solid fill (Continue, Download PDF)
- Secondary: Outline style (Edit, Try Again)
- Tertiary: Text only (Cancel, Skip)
- Icon + text combination for clarity

---

## Animations

**Minimal Animation Strategy:**
- Microphone button pulse during recording (1.5s loop)
- Smooth transitions between steps (300ms ease)
- PDF generation loading spinner
- Success checkmark animation (500ms)
- No decorative animations

---

## Images

**Logo Placement:**
- BBMP Bengaluru official logo in header (h-12)
- Watermark version in PDF preview (subtle opacity)

**No Hero Image:** This is a utility application - lead directly with purpose statement and voice recording interface.

---

## Accessibility

- High contrast text (minimum 4.5:1 ratio)
- Focus indicators on all interactive elements (ring-2)
- ARIA labels for voice recording states
- Keyboard navigation support
- Screen reader announcements for voice recognition status
- Touch-friendly targets (minimum 44x44px)
- Text alternatives for icons
- Error messages with clear resolution steps

---

## Responsive Behavior

**Mobile (< 768px):**
- Single column layout
- Full-width buttons and cards
- Larger touch targets for voice button (w-24 h-24)
- Stack PDF preview details vertically

**Desktop (≥ 768px):**
- Centered content with max-w-2xl
- Side-by-side layout for PDF preview details
- Inline action buttons