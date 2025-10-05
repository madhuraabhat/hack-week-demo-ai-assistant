# 🎨 AI Assistant - User Interface Guide

## Visual Layout Guide

### 1. Sidecar Panel Mode

```
┌─────────────────────────────────────────────────────────────────────┐
│  [≡] Viva Insights                    [Search] [AI Assistant ↗️]    │
└─────────────────────────────────────────────────────────────────────┘
│                                                                       │
│  ┌──────────┐                                      ┌───────────────┐ │
│  │          │                                      │               │ │
│  │ Sidebar  │     Main Dashboard Content          │   Sidecar     │ │
│  │          │                                      │   Panel       │ │
│  │ • Dash   │     ┌────────────────────────┐      │               │ │
│  │ • Reports│     │  Copilot Adoption      │      │ ┌───────────┐ │ │
│  │          │     │  Rate: 64%             │      │ │   [X]     │ │ │
│  │          │     └────────────────────────┘      │ └───────────┘ │ │
│  │          │                                      │               │ │
│  │          │     Charts and metrics...            │ Viva Insights │ │
│  │          │                                      │ Assistant     │ │
│  │          │                                      │               │ │
│  └──────────┘                                      │ Ask me about  │ │
│                                                    │ dashboard...  │ │
│                                                    │               │ │
│                                                    │ ┌───────────┐ │ │
│                                    [💬]            │ │User: What │ │ │
│                                                    │ │is the     │ │ │
│                                                    │ │adoption?  │ │ │
│                                                    │ └───────────┘ │ │
│                                                    │               │ │
│                                                    │ ┌───────────┐ │ │
│                                                    │ │AI: The... │ │ │
│                                                    │ │           │ │ │
│                                                    │ └───────────┘ │ │
│                                                    │               │ │
│                                                    │ ┌───────────┐ │ │
│                                                    │ │ Type here │ │ │
│                                                    │ └─────[Send]┘ │ │
│                                                    └───────────────┘ │
└───────────────────────────────────────────────────────────────────────┘
```

### 2. Full-Screen Chat Mode

```
┌─────────────────────────────────────────────────────────────────────┐
│  [← Back to Dashboard]                                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐│
│  │  Viva Insights Assistant                                        ││
│  │  Ask me about Copilot dashboard, metrics, reports, and features ││
│  └─────────────────────────────────────────────────────────────────┘│
│                                                                       │
│                                                                       │
│    ┌────────────────────────────────────────────┐                   │
│    │ 💬 User Message                            │                   │
│    │ What is the Copilot adoption rate?        │                   │
│    └────────────────────────────────────────────┘                   │
│                                                                       │
│  ┌────────────────────────────────────────────────┐                 │
│  │ 🤖 AI Response                                 │                 │
│  │                                                │                 │
│  │ ## Copilot Adoption Rate                      │                 │
│  │                                                │                 │
│  │ The **Copilot adoption rate** shows...        │                 │
│  │                                                │                 │
│  │ ### Calculation                                │                 │
│  │ - Formula: (Active / Licensed) × 100          │                 │
│  │ - Current: 64%                                 │                 │
│  └────────────────────────────────────────────────┘                 │
│                                                                       │
│    ┌────────────────────────────────────────────┐                   │
│    │ 💬 User Message                            │                   │
│    │ How can I see more details?               │                   │
│    └────────────────────────────────────────────┘                   │
│                                                                       │
│  ┌────────────────────────────────────────────────┐                 │
│  │ 🤖 AI Response (streaming...)                  │                 │
│  │ To see more details...                         │ ● ● ●          │
│  └────────────────────────────────────────────────┘                 │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────┬────────┐   │
│  │  Ask a question...                                 │ [Send] │   │
│  └────────────────────────────────────────────────────┴────────┘   │
└───────────────────────────────────────────────────────────────────────┘
```

## UI Components Breakdown

### Sidecar Panel Components

#### 1. Floating Chat Button
```
┌─────────┐
│  💬     │  ← Blue circular button
│         │     Position: bottom-right
└─────────┘     z-index: 50
```

**Properties:**
- Background: `bg-blue-600`
- Hover: `hover:bg-blue-700`
- Shadow: `shadow-lg`
- Size: 56px × 56px (p-4)

#### 2. Sidecar Panel
```
┌───────────────────┐
│  [X]              │  ← Close button (top-right)
│                   │
│  Viva Insights    │  ← Header
│  Assistant        │
│                   │
│  Ask me about...  │  ← Subtitle
│                   │
│  ┌─────────────┐  │
│  │ Messages    │  │  ← Scrollable area
│  │ ...         │  │
│  └─────────────┘  │
│                   │
│  ┌─────────────┐  │
│  │ Input  [Send]│  │  ← Fixed bottom
│  └─────────────┘  │
└───────────────────┘
```

**Properties:**
- Width: 384px (w-96)
- Position: Fixed right
- Shadow: `shadow-2xl`
- Border: `border-l border-gray-200`

### Full-Screen Components

#### 1. Navigation Bar
```
┌─────────────────────────────────────────┐
│  [← Back to Dashboard]                  │
└─────────────────────────────────────────┘
```

**Properties:**
- Height: Auto (py-3)
- Background: `bg-white`
- Border: `border-b border-gray-200`

#### 2. Chat Header
```
┌─────────────────────────────────────────┐
│  Viva Insights Assistant                │
│  Ask me about Copilot dashboard...      │
└─────────────────────────────────────────┘
```

**Properties:**
- Background: `bg-white`
- Padding: `px-6 py-4`
- Shadow: `shadow-sm`

### Message Bubbles

#### User Message
```
                    ┌────────────────────┐
                    │ Your question here │
                    └────────────────────┘
```

**Properties:**
- Background: `bg-blue-600`
- Text: `text-white`
- Alignment: Right
- Border radius: `rounded-lg`
- Max width: 80%

#### AI Response
```
┌────────────────────┐
│ AI response here   │
│                    │
│ With **markdown**  │
│ - Lists            │
│ - Formatting       │
└────────────────────┘
```

**Properties:**
- Background: `bg-white`
- Text: `text-gray-800`
- Border: `border border-gray-200`
- Alignment: Left
- Max width: 80%
- Shadow: `shadow-sm`

### Welcome Screen (First Load)

```
┌─────────────────────────────────────────┐
│              ┌─────┐                    │
│              │ 💬  │                    │
│              └─────┘                    │
│                                         │
│        Welcome! How can I help?        │
│                                         │
│   I can help you understand the        │
│   Copilot dashboard...                 │
│                                         │
│  ┌──────────────┐ ┌──────────────┐    │
│  │ What is the  │ │ How do I     │    │
│  │ adoption?    │ │ navigate?    │    │
│  └──────────────┘ └──────────────┘    │
│                                         │
│  ┌──────────────┐ ┌──────────────┐    │
│  │ Explain the  │ │ What reports │    │
│  │ steps        │ │ available?   │    │
│  └──────────────┘ └──────────────┘    │
└─────────────────────────────────────────┘
```

**Suggested Questions:**
- Clickable cards
- Hover effect: `hover:border-blue-400`
- Grid layout: 2 columns on desktop

### Loading States

#### Typing Indicator
```
┌────────────────────┐
│ ● ● ●              │  ← Animated dots
└────────────────────┘
```

**Animation:**
- Bounce effect
- Staggered delay (0.1s, 0.2s)
- Blue color (`bg-blue-600`)

#### Streaming Response
```
┌────────────────────┐
│ The Copilot       │  ← Text appears
│ adoption rate is  │     word by word
│ calculated as...█ │     Cursor visible
└────────────────────┘
```

### Input Area

```
┌─────────────────────────────────────────┐
│  ┌────────────────────────┬─────────┐  │
│  │ Ask a question...      │ [Send] │  │
│  └────────────────────────┴─────────┘  │
└─────────────────────────────────────────┘
```

**Properties:**
- Border: `border border-gray-300`
- Focus: `focus:ring-2 focus:ring-blue-500`
- Button: `bg-blue-600 hover:bg-blue-700`
- Disabled state when streaming

## Color Palette

### Primary Colors
- **Blue (Primary)**: `#2563eb` (bg-blue-600)
- **Blue Hover**: `#1d4ed8` (bg-blue-700)
- **Blue Light**: `#3b82f6` (bg-blue-500)

### Neutral Colors
- **White**: `#ffffff` (bg-white)
- **Gray 50**: `#f9fafb` (bg-gray-50)
- **Gray 200**: `#e5e7eb` (border-gray-200)
- **Gray 600**: `#4b5563` (text-gray-600)
- **Gray 800**: `#1f2937` (text-gray-800)
- **Gray 900**: `#111827` (text-gray-900)

### Status Colors
- **Success**: Green (not currently used)
- **Error**: Red (for error messages)
- **Warning**: Yellow (not currently used)

## Typography

### Font Family
- System default: "Segoe UI", Arial, sans-serif

### Font Sizes
- **H1**: `text-lg` (18px) - Main headings in responses
- **H2**: `text-base` (16px) - Subheadings
- **H3**: `text-sm` (14px) - Minor headings
- **Body**: `text-sm` (14px) - Regular text
- **Small**: `text-xs` (12px) - Captions

### Font Weights
- **Bold**: `font-bold` (700) - H1 headings
- **Semibold**: `font-semibold` (600) - H2, H3, buttons
- **Medium**: `font-medium` (500) - Labels
- **Regular**: `font-normal` (400) - Body text

## Spacing & Layout

### Padding
- **Container**: `px-6 py-4` (24px horizontal, 16px vertical)
- **Message bubble**: `px-4 py-3` (16px horizontal, 12px vertical)
- **Button**: `px-6 py-3` (24px horizontal, 12px vertical)

### Margins
- **Message spacing**: `mb-4` (16px between messages)
- **Section spacing**: `mt-2 mb-1` (8px top, 4px bottom)

### Gaps
- **Form elements**: `gap-3` (12px)
- **Grid items**: `gap-6` (24px)

## Responsive Breakpoints

### Desktop (Default)
- Full width messages (up to 80% of container)
- 2-column suggested questions

### Tablet (md: 768px)
- Slightly narrower sidecar
- Single column suggested questions

### Mobile (sm: 640px)
- Full-width sidecar
- Adjusted padding
- Larger touch targets

## Animations

### Transitions
- **Button hover**: `transition-colors` (200ms)
- **Panel slide**: `transition-all` (300ms)
- **Scroll**: `smooth` behavior

### Keyframes
- **Bounce** (typing indicator)
  - 0%, 100%: translateY(0)
  - 50%: translateY(-10px)

## Accessibility

### Focus States
- Blue outline: `focus:ring-2 focus:ring-blue-500`
- Offset: `focus:ring-offset-2`

### Keyboard Navigation
- Tab order: Button → Input → Send
- Enter to submit
- Esc to close sidecar (not implemented)

### ARIA Labels
- Buttons have descriptive labels
- Input has placeholder
- Loading states announced

## Icons

### Chat Icon (SVG)
```xml
<svg viewBox="0 0 24 24">
  <path d="M8 10h.01M12 10h.01M16 10h.01
           M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14
           a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
</svg>
```

### Back Arrow (SVG)
```xml
<svg viewBox="0 0 24 24">
  <path d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
</svg>
```

### Close Icon (SVG)
```xml
<svg viewBox="0 0 24 24">
  <path d="M6 18L18 6M6 6l12 12"/>
</svg>
```

## Best Practices

### Do's ✅
- Use consistent spacing (multiples of 4px)
- Maintain color contrast for readability
- Provide visual feedback on interactions
- Keep animations smooth and subtle
- Use semantic HTML elements

### Don'ts ❌
- Don't block user input during streaming
- Don't use jarring animations
- Don't overflow text without scrolling
- Don't hide error messages
- Don't use inconsistent button styles

---

This UI guide ensures consistent, professional, and user-friendly design throughout the AI assistant interface.
