# CCI Conversation Simulator — Implementation Plan

## Overview
A mobile-friendly web app that simulates Dr. Mark Savickas administering the Career Construction Interview (CCI). Powered by the Claude API, it guides users through the full CCI process and generates a narrative life portrait from their responses.

## Tech Stack
- **Framework**: Next.js 14 (App Router) — full-stack React with built-in API routes
- **Styling**: Tailwind CSS — mobile-first, responsive design
- **AI**: Claude API (Anthropic SDK) — conversational engine
- **State**: React state + server-side session storage (JSON files initially)
- **Deployment-ready**: Vercel-compatible

## Architecture

### Frontend (Chat UI)
- Clean, warm, conversational chat interface (not clinical)
- Message bubbles for counselor (AI) and client (user)
- Typing indicator while AI responds
- Progress indicator showing current CCI phase
- Mobile-friendly (responsive, touch-friendly)
- Landing page with role selection: Student, Client, or Career Practitioner

### Backend (API Routes)
- `POST /api/chat` — sends user message + conversation history to Claude, returns AI response
- `POST /api/portrait` — triggers life portrait generation from collected responses
- Claude API key stored in `.env.local` (never exposed to client)

### AI System Prompt
A detailed system prompt that instructs Claude to act as Dr. Savickas administering the CCI, including:
- The exact question wordings from the manual
- Follow-up probes for each question
- Handling strategies when users get stuck
- The egalitarian, caring tone
- Phase tracking (entry → CCI questions → narrative processing)
- Life portrait generation using the 7-task template

## CCI Session Flow (What the User Experiences)

### Phase 0: Welcome & Entry
1. Warm greeting, establish rapport
2. Brief explanation of the process
3. Entry question: "How may I be useful to you?"
4. Explore transition narrative, normalize, co-construct goals

### Phase 1: CCI Questions (in order)
1. **Role Models** — 3 people admired in childhood, personality adjectives for each
2. **Magazines/TV/Websites** — 3 favorites, interrogate each for interests
3. **Favorite Story** — current favorite from book/movie, told in own words
4. **Favorite Saying** — their own (not a parent's)
5. **Early Recollections** — 3 specific memories (age 3-6), feeling + headline for each

### Phase 2: Session Close
- Ask if anything else to mention
- Preview the narrative processing step

### Phase 3: Life Portrait (Narrative Processing)
- AI generates the life portrait using the 7-task template from the manual
- Presented segment by segment with pauses for reflection
- Answers: Who are you? Where to work? What to do? Why? How to begin?

### Phase 4: Action Planning
- Revisit entry question
- Co-construct next steps
- Close with the user's favorite saying

## File Structure
```
cci_cs/
├── Assets/                          # Savickas manual (existing)
├── .env.local                       # ANTHROPIC_API_KEY
├── .claude/launch.json              # Dev server config
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout, fonts, metadata
│   │   ├── page.tsx                  # Landing page
│   │   ├── chat/
│   │   │   └── page.tsx             # Chat interface
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts         # Claude API endpoint
│   │   └── globals.css              # Tailwind imports + custom styles
│   ├── components/
│   │   ├── ChatWindow.tsx           # Main chat container
│   │   ├── MessageBubble.tsx        # Individual message display
│   │   ├── ChatInput.tsx            # Text input + send button
│   │   ├── ProgressBar.tsx          # CCI phase indicator
│   │   └── LandingHero.tsx          # Landing page hero section
│   ├── lib/
│   │   ├── systemPrompt.ts          # The CCI system prompt for Claude
│   │   └── anthropic.ts             # Anthropic SDK client setup
│   └── types/
│       └── index.ts                 # TypeScript types
└── PLAN.md
```

## Build Order
1. **Scaffold** — Next.js project, Tailwind, dependencies
2. **Landing page** — Simple intro + "Begin Interview" button
3. **Chat UI** — Message bubbles, input, responsive layout
4. **API route** — Claude API integration with system prompt
5. **System prompt** — The core CCI logic (entry, 5 questions, probes, stuck handling)
6. **Narrative processing** — Life portrait generation
7. **Progress indicator** — Visual phase tracking
8. **Polish** — Loading states, error handling, mobile refinement

## Key Design Decisions
- **Next.js** over plain React: built-in API routes keep the Claude API key secure server-side
- **Chat-based UI**: feels natural for a conversation simulator; familiar UX pattern
- **Single system prompt approach**: Claude manages the conversation flow via a detailed system prompt rather than hardcoded branching logic — more natural and flexible
- **No database initially**: conversation state lives in the browser session; can add persistence later
- **Streaming responses**: use Claude's streaming API for a more natural feel (text appears gradually)
