# e-Katha BBMP Application

## Overview
A voice-enabled e-Katha property document generator for BBMP (Bruhat Bengaluru Mahanagara Palike) Bengaluru. This application allows users to generate official property e-Katha certificates using voice recognition or manual text input, with PDF download functionality.

## Current State
**Status:** MVP Complete - Voice recognition, form flow, PDF generation, and download all implemented

**Last Updated:** November 7, 2025

## Key Features
1. **Voice Recognition Input**
   - Web Speech API integration for voice-to-text
   - Real-time transcription display
   - Manual text input fallback
   - Support for English (Indian accent)

2. **Step-by-Step Question Flow**
   - Progressive disclosure of 4 questions
   - Visual progress indicator
   - Edit capability for captured answers
   - Questions: Name, Phone Number, Property ID, Address

3. **PDF Generation & Download**
   - Auto-generated unique Katha number (format: KTH-XXX-XXXXXX)
   - Professional PDF with BBMP branding
   - Includes all property details in tabular format
   - Official seal and timestamp
   - One-click download functionality

4. **BBMP Branding**
   - Official BBMP Bengaluru logo in header and PDF
   - Green primary color scheme (government service aesthetic)
   - Professional, trustworthy design

## Project Architecture

### Frontend (Pure JavaScript + React)
- **Technology:** React (JSX, no TypeScript)
- **Routing:** Wouter
- **Styling:** Tailwind CSS + Shadcn UI components
- **State Management:** React hooks + TanStack Query
- **PDF Generation:** jsPDF + jsPDF-AutoTable
- **Voice Recognition:** Web Speech API (browser native)

### Backend (JavaScript)
- **Framework:** Express.js
- **Storage:** In-memory storage (MemStorage)
- **Validation:** Zod schemas
- **API Endpoints:**
  - POST /api/katha - Create new katha certificate
  - GET /api/katha/:id - Retrieve katha by ID
  - GET /api/kathas - List all kathas

### File Structure
```
client/
├── src/
│   ├── components/
│   │   ├── VoiceRecorder.jsx - Voice recognition component
│   │   ├── QuestionFlow.jsx - Question display and answer capture
│   │   └── PdfPreview.jsx - PDF preview and download
│   ├── pages/
│   │   └── Home.jsx - Main application page
│   ├── App.jsx - App wrapper with routing
│   └── main.jsx - Entry point
server/
├── storage.js - In-memory storage implementation
├── routes.js - API route handlers
└── index.ts - Express server setup
shared/
└── schema.js - Shared data schemas and validation
```

## Data Model

### Katha Schema
```javascript
{
  id: String (UUID),
  kathaNumber: String (unique, format: KTH-XXX-XXXXXX),
  name: String,
  phone: String (min 10 digits),
  propertyId: String,
  address: String,
  generatedDate: ISO DateTime
}
```

## Design System

### Colors (BBMP Theme)
- **Primary:** Green (#228B22 / hsl(142 71% 35%)) - Official government color
- **Background:** Light gray for clean, professional look
- **Card:** Slightly elevated white/light cards
- **Text Hierarchy:** Foreground, muted-foreground, muted-foreground (tertiary)

### Typography
- **Font Family:** Inter (primary), Roboto (fallback)
- **Headings:** Font-semibold, sizes: H1 (2.5rem), H2 (1.875rem), H3 (1.5rem)
- **Body:** 1rem, regular weight
- **Labels:** 0.875rem, medium weight

### Spacing System
- Micro: p-2, gap-2
- Standard: p-4, gap-4
- Section: p-8, gap-8
- Major: py-16

## User Flow
1. User lands on homepage with BBMP header
2. Sees Step 1 of 4 with progress bar
3. Can click microphone button to speak or type manually
4. Voice input captured and displayed for confirmation
5. Option to edit answer before proceeding
6. Clicks "Next" to advance to next question
7. Repeats for all 4 questions
8. After last question, clicks "Generate Katha"
9. Sees PDF preview with auto-generated Katha number
10. Downloads PDF certificate with one click

## Voice Recognition Details
- **API:** Web Speech API (SpeechRecognition)
- **Language:** en-IN (English - India)
- **Mode:** Non-continuous, single result per activation
- **Browser Support:** Chrome, Edge, Safari (with webkit prefix)
- **Fallback:** Manual text input always available
- **Error Handling:** 
  - No speech detected
  - Microphone access denied
  - Recognition errors

## PDF Format
- **Size:** A4
- **Header:** BBMP logo + title + organization name
- **Katha Number:** Prominently displayed in green
- **Details:** Tabular format with field labels
- **Footer:** Official seal box + document ID
- **Filename:** e-Katha-{kathaNumber}.pdf

## Dependencies
- jspdf - PDF generation
- jspdf-autotable - Table formatting in PDF
- zod - Schema validation
- @tanstack/react-query - Data fetching/caching
- lucide-react - Icons
- shadcn/ui - UI component library

## Technical Notes
- **Pure JavaScript:** All application code is in .jsx (no TypeScript except UI components)
- **No Mock Data:** All features are fully functional with real data persistence
- **In-Memory Storage:** Suitable for development; data resets on server restart
- **Port:** Application runs on port 5000 (both frontend and backend)
- **Voice Recognition:** Requires HTTPS or localhost to work
- **Browser Compatibility:** Modern browsers with Web Speech API support

## Future Enhancements (Not in MVP)
- Multi-language support (Kannada, Hindi)
- Email delivery of PDF
- Katha history and retrieval
- Print-optimized layout
- Database persistence (PostgreSQL)
- User authentication
- Search by Katha number
