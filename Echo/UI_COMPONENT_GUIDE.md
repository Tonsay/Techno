# UI Component Reference Guide

## 📐 Layout Structure

### Shared Layout
All authenticated pages use this structure:
```
┌─────────────────────────────────────────────────────┐
│  Logo              Search ⌘F    🔔  👤 Profile     │  ← Header
├──────────┬─────────────────────────────────────────┤
│          │                                           │
│ Nav      │                                           │
│ Links    │           Main Content Area               │
│          │                                           │
│ Download │                                           │
│ Card     │                                           │
└──────────┴─────────────────────────────────────────┘
```

---

## 🎨 Color & Status System

### SLA Status Badges
```
CRITICAL/OVERDUE        WARNING              HEALTHY
┌──────────────┐        ┌──────────────┐     ┌──────────────┐
│ 🚨 12h Left  │        │ ⏳ 2 Days     │     │ ✓ 5 Days     │
│ bg-red-50    │        │ bg-amber-50   │     │ bg-green-50  │
│ text-red-600 │        │ text-amber-600│     │ text-green-600
└──────────────┘        └──────────────┘     └──────────────┘
```

---

## 📋 Component Showcase

### 1. TICKET CARD (Client Kanban)
```
┌──────────────────────────┐
│ REQ-102          [SJ]     │  ← Task ID, Admin Avatar
├──────────────────────────┤
│ Upload PRC License       │  ← Title
│ Valid license required   │  ← Description
├──────────────────────────┤
│ 🚨 12h Remaining         │  ← SLA Badge
├──────────────────────────┤
│  📁 Upload File          │  ← Action Button
└──────────────────────────┘
```

### 2. HOSPITAL CARD (Apply Marketplace)
```
┌──────────────────────────┐
│      🏥                  │  ← Logo
│  (Hospital Image)        │
├──────────────────────────┤
│ St. Luke's Medical Center│  ← Name
│ BGC, Taguig             │  ← Location
├──────────────────────────┤
│ ⚠️ Missing Requirements:│  ← Requirements
│ • NBI Clearance        │
│ • Board Certificate    │
├──────────────────────────┤
│  Complete Profile...   │  ← Disabled Button
└──────────────────────────┘
```

### 3. DATA TABLE ROW (Admin Review)
```
┌─────────────┬──────────────┬──────────────┬───────────────┬──────────┐
│ [MS]        │ PRC License  │ Jan 15, 2026 │ 🚨 Overdue 2d │ 👁 ✓ ✗  │
│ Dr. Maria   │              │              │ bg-red-50     │ Actions │
└─────────────┴──────────────┴──────────────┴───────────────┴──────────┘
```

### 4. KANBAN COLUMN LAYOUT (Client Tickets)
```
┌────────────────────────────┐
│ To-Do (3)                  │
├────────────────────────────┤
│  ┌──────────────────────┐  │
│  │ REQ-101              │  │
│  │ Upload PRC License   │  │
│  │ 🚨 12h Remaining     │  │
│  └──────────────────────┘  │
│                            │
│  ┌──────────────────────┐  │
│  │ REQ-105              │  │
│  │ DEA Registration     │  │
│  │ ✓ 5 Days Left        │  │
│  └──────────────────────┘  │
└────────────────────────────┘
```

---

## 🎯 Interactive Elements

### Button States
```
PRIMARY (Green)
┌──────────────────┐
│ ✓ Approve        │  ← Hover: bg-emerald-800
│ bg-emerald-700   │     Cursor: pointer
└──────────────────┘

DISABLED (Gray)
┌──────────────────┐
│ ✗ Approve        │  ← Cursor: not-allowed
│ bg-gray-300      │     Opacity: 50%
└──────────────────┘

SECONDARY (Outline)
┌──────────────────┐
│ ↻ Edit Profile   │  ← Hover: bg-green-50
│ border-emerald   │     
└──────────────────┘
```

### Input Fields
```
Focus State:
┌─────────────────────────────────┐
│ Search documents...      ⌘F     │  ← Focus ring: 2px emerald
│ border-2 border-emerald-500     │
└─────────────────────────────────┘

Default State:
┌─────────────────────────────────┐
│ Search documents...             │  ← Light border
│ border border-gray-200          │
└─────────────────────────────────┘
```

---

## 🔔 Notification Badge

```
Unread Count:
     🔔
     •  ← Red dot (w-2 h-2 bg-red-500)

Dropdown:
┌─────────────────────────────────┐
│ Notifications                   │
├─────────────────────────────────┤
│ New ticket: Upload PRC License  │
│ Document verified successfully  │
│ Upload reminder: Board Cert     │
└─────────────────────────────────┘
```

---

## 💬 Chat Interface

### Message Structure
```
ADMIN MESSAGE:
┌─────────────────────────┐
│ Hi Dr. Santos!          │  ← bg-gray-100
│ I've received your docs │  ← text-gray-900
│ 10:30 AM                │  ← text-gray-500
└─────────────────────────┘

CLIENT MESSAGE:
                    ┌─────────────────────────┐
                    │ Thanks for confirming!  │  ← bg-emerald-700
                    │ Looking forward to it   │  ← text-white
                    │ 10:32 AM                │  ← text-emerald-100
                    └─────────────────────────┘
```

---

## 📊 Analytics Cards

### Stat Card Grid
```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ ✓ 156        │  │ ⏳ 23         │  │ 🚨 4          │  │ 📈 89         │
│ Total Docs   │  │ Pending      │  │ Overdue      │  │ Completed    │
│ +12%         │  │ -5%          │  │ +2%          │  │ +18%         │
│ bg-green-50  │  │ bg-amber-50  │  │ bg-red-50    │  │ bg-blue-50   │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
```

---

## 🎭 Form Elements

### Form Layout
```
┌────────────────────────────────────┐
│ Create New Ticket                  │
├────────────────────────────────────┤
│                                    │
│ Select Client/Doctor               │
│ [▼ Choose a client...]            │
│                                    │
│ Document Type                      │
│ [▼ Choose document...]            │
│                                    │
│ Set SLA Deadline                   │
│ [📅 Date/Time Picker]             │
│                                    │
│ Additional Instructions            │
│ [Text Area - 3 lines]             │
│                                    │
│ [➤ Send Ticket to Client]         │
│  bg-emerald-700 text-white         │
│                                    │
└────────────────────────────────────┘
```

---

## 🧭 Navigation Active State

### Sidebar Active Link
```
INACTIVE:
│ 📋 Apply        │  ← text-gray-600
│                 │  ← hover: bg-gray-50
└─────────────────┘

ACTIVE:
│ 📋 Apply        │  ← bg-green-50
│                 │  ← text-green-800
│                 │  ← font-semibold
└─────────────────┘
```

---

## 🌈 Typography Hierarchy

```
PAGE TITLE
┌──────────────────────────────────┐
│ Request Client Documents         │  ← text-3xl font-bold text-gray-900
│ Manage document requests...      │  ← text-sm text-gray-500
└──────────────────────────────────┘

SECTION HEADER
┌──────────────────────────────────┐
│ Recent Tickets Sent              │  ← text-lg font-bold text-gray-900
└──────────────────────────────────┘

ITEM LABEL
┌──────────────────────────────────┐
│ Select Client/Doctor             │  ← text-xs font-semibold text-gray-700
└──────────────────────────────────┘

BODY TEXT
┌──────────────────────────────────┐
│ Dr. Maria Santos                 │  ← text-sm text-gray-600
└──────────────────────────────────┘

MUTED TEXT
┌──────────────────────────────────┐
│ PRC License • 2 hours ago        │  ← text-xs text-gray-500
└──────────────────────────────────┘
```

---

## 🎬 Animation & Transitions

```
All transitions use: transition
Duration: 200-300ms
Easing: ease-in-out (default)

Button Hover:
  Normal → Darker shade
  Shadow: shadow-sm → shadow-md
  
Link Hover:
  Color shift
  Background highlight
```

---

## 📱 Responsive Breakpoints

```
Desktop (Default)
┌─────────────────────────────────┐
│ 1440px+ optimized layout        │
└─────────────────────────────────┘

Grid Layouts:
- 4 columns: grid-cols-4
- 3 columns: grid-cols-3  
- 2 columns: grid-cols-2
- 1 column: grid-cols-1 (fallback)

Containers:
- Max width: 100% (full width)
- Padding: px-8 py-8
- Gap: gap-6, gap-8
```

---

## ✨ Shadow & Border System

### Card Styling
```
Border:       border border-gray-100
Shadow:       shadow-sm (soft)
Hover:        shadow-md (on hover)
Corner:       rounded-2xl (16px)
Background:   bg-white
```

### Global Background
```
Page BG:      bg-slate-50 (very light gray)
Container BG: bg-white
Text:         text-gray-900 (dark gray)
Muted:        text-gray-500 (medium gray)
```

---

## 🎯 Accessibility Features

✅ Semantic HTML
✅ ARIA labels where needed
✅ Keyboard navigation
✅ Color contrast ratio compliant
✅ Focus ring on inputs
✅ Icon + text labels
✅ Alt text for images

---

## 📦 How to Customize

### Change Primary Color
```javascript
// tailwind.config.js
theme: {
  colors: {
    emerald: { 700: '#yourColor' }
  }
}
```

### Adjust Spacing
```javascript
// Modify in components:
className="px-8 py-4"  // Change values
```

### Update Typography
```javascript
// Modify in components:
className="text-3xl font-bold"  // Change sizes
```

---

This guide demonstrates all UI patterns used throughout the application! 🎨
