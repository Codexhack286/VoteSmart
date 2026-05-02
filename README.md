# VoteSmart 🇮🇳

VoteSmart is a production-grade, interactive web application designed to empower Indian citizens with voter literacy and election transparency. It simplifies the complex democratic process through an engaging, persona-driven experience.

## 🚀 Live Demo
**URL**: [https://votesmart-d1fa1.web.app](https://votesmart-d1fa1.web.app)

## ✨ Features

- **Interactive Election Simulation**: A 6-stage walkthrough of the Indian election process (Registration, Nomination, Campaigning, Polling, Counting, Results) featuring rich informative content, infographics, and a mock EVM experience.
- **AI-Powered Assistant**: A persona-based chat interface (powered by Google Gemini) that tailors information to different voter profiles:
  - **First-time Voter**: Simple, step-by-step guidance.
  - **Rural Voter**: Relatable metaphors and simplified language.
  - **Policy Researcher**: Data-driven responses with citations.
  - **School Student**: Fun analogies and civics facts.
- **Candidate Fact Checker**: A grounded search tool to verify political claims against verified evidence and official records.
- **Booth Finder**: An interactive map integration using Leaflet to help citizens locate their nearest polling station via pincode.
- **Voter Literacy Quiz**: Stage-by-stage knowledge checks with instant feedback to boost democratic awareness.
- **Official ECI Resources**: A sticky bottom navigation bar providing quick access to official Election Commission of India portals.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **AI**: [Google Gemini SDK](https://ai.google.dev/) (`gemini-2.5-flash`)
- **Maps**: [Leaflet](https://leafletjs.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Hosting/DB**: [Firebase](https://firebase.google.com/) (Hosting & Firestore)

## 📦 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/VoteSmart.git
   cd VoteSmart
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

5. **Build for production**:
   ```bash
   npm run build
   ```

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---
*Built with ❤️ for Indian Democracy.*
