# VoteSmart 🇮🇳 — Interactive Election Education Platform

VoteSmart is a production-grade web application designed to empower Indian citizens through voter literacy and election transparency. By leveraging **Generative AI** and **interactive data visualizations**, it simplifies the democratic process into a personalized, engaging experience.

---

## 🚀 Live Deployment
**URL**: [https://votesmart-d1fa1.web.app](https://votesmart-d1fa1.web.app)

## ✨ Core Features

### 1. Interactive Election Simulation
*   **6-Stage Walkthrough**: Experience the journey from Voter Registration to Results Announcement.
*   **Educational Infographics**: Each stage features "Did You Know?" facts, statistics, and step-by-step process flows.
*   **Mock EVM Experience**: A interactive voting booth simulation to familiarize users with the Electronic Voting Machine interface.

### 2. AI-Powered Persona Assistant (Gemini 2.5 Flash)
A context-aware chat interface that tailors its responses based on the user's selected persona:
*   **🙋 First-time Voter**: Simplified guidance on registration and documentation.
*   **🌾 Rural Voter**: Accessible language using relatable agricultural and community metaphors.
*   **📊 Policy Researcher**: Data-heavy responses with citations and official ECI form references.
*   **🎒 School Student**: Engaging civics lessons through fun analogies and stories.

### 3. Candidate Neutral Fact Checker
*   **Grounded Search**: Utilizes Google Gemini's search retrieval to verify political claims.
*   **Verified Sources**: Cross-references information against ECI affidavits and official government records.
*   **JSON-Structured Evidence**: Provides clear "Claim vs. Evidence" tables with source citations.

### 4. Interactive Booth Finder
*   **Map Integration**: Powered by Leaflet and OpenStreetMap.
*   **Pincode Search**: Instantly locate polling station clusters by entering a 6-digit area pincode.

### 5. Voter Literacy Quiz
*   **Gamified Learning**: Stage-specific knowledge checks.
*   **Progress Tracking**: Interactive cards showing completion status and performance badges.

---

## 🛠️ Technical Architecture

### Tech Stack
- **Frontend**: React 19, Vite 8
- **Styling**: Tailwind CSS 4 (Utility-first, Zero custom CSS)
- **AI Integration**: Google Gemini SDK (`gemini-2.5-flash`) with Safety Settings & Grounding
- **Maps**: Leaflet.js
- **Icons**: Lucide React
- **Hosting**: Firebase Hosting with customized security headers

### Project Structure
```text
src/
├── components/          # Reusable UI components
│   ├── assistant/       # AI Chat interface elements
│   ├── factchecker/     # Verification tables and logic
│   ├── layout/          # Navbar, Sidebar, and ECI Bar
│   ├── persona/         # Context-driven persona selection
│   ├── quiz/            # Gamified assessment modals
│   └── timeline/        # Interactive simulation modules
├── hooks/               # Custom hooks (Gemini, Persona, Search)
├── lib/                 # Shared logic, data, and constants
├── pages/               # Main route views
└── test/                # Test configuration and setup
```

---

## 🧪 Testing & Quality Assurance
The project maintains a rigorous testing suite with **21 automated tests** passing across 6 core modules.

*   **Framework**: Vitest + React Testing Library + JSDOM
*   **Coverage**:
    *   **Unit**: Quiz logic, stage data, and constants validation.
    *   **Integration**: Persona state persistence and AI hook error handling.
    *   **Component**: App smoke tests and Quiz modal interactions.

**Run tests locally**:
```bash
npm test
```

---

## ♿ Accessibility & Performance
*   **WCAG Compliant**: 100% score targets for accessibility via `aria-label` attributes and `aria-hidden` icon markers.
*   **Optimized Performance**: 476KB gzipped production bundle with immutable asset caching.
*   **Secure Headers**: Implemented `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy`.

---

## 📦 Local Setup

1. **Clone & Install**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/VoteSmart.git
   cd VoteSmart
   npm install
   ```

2. **Configure Environment**:
   Create a `.env` file:
   ```env
   VITE_GEMINI_API_KEY=your_google_ai_studio_key
   ```

3. **Development & Build**:
   ```bash
   npm run dev    # Start dev server
   npm run build  # Generate production bundle
   ```

---

## 📜 License
Open-source project licensed under the [MIT License](LICENSE).

*Developed for the Hack2Skills Virtual Prompt Wars Biweekly Hackathon.*
