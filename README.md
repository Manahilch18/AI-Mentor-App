 <div align="center">

# 🧠 AI Mentor App

**Your personal AI-powered learning mentor — chat, quiz, and master any topic**
<img width="952" height="491" alt="image" src="https://github.com/user-attachments/assets/c9f5e9fe-b59a-4175-a2e1-c45e5acb62a1" />


</div>

---

## 📸 Screenshots

> 💡 **Tip:** Replace the placeholders below with actual screenshots of your app.

 | Dashboard |
 |---|
 |<img width="913" height="500" alt="image" src="https://github.com/user-attachments/assets/c77a2d6c-773d-4124-a404-8a917e773a5f" />
 |

| Chat View | Test Arena |
|---|---|
| <img width="896" height="530" alt="image" src="https://github.com/user-attachments/assets/d1a4c20c-c559-4561-8249-21098186ef64" />
| <img width="902" height="486" alt="image" src="https://github.com/user-attachments/assets/d466c856-8e76-4be4-afbd-c8c845f705cd" />
 |

---

## ✨ Features

- 🤖 **AI Chat Mentor** — Conversational learning powered by Groq AI with two modes:
  - 📘 **Overview Mode** — Beginner-friendly explanations
  - 🔬 **Deep Dive Mode** — Senior-level technical depth
- 🧪 **Test Arena** — Focused quizzes with AI-evaluated answers and mastery scoring
- 📊 **Progress Tracking** — Visual progress bar, quiz count, and level indicators
- 💡 **Industry Insights** — Interview-style tips relevant to your current topic
- 💾 **Persistent State** — Chat history saved in `localStorage` across sessions
- 📱 **Responsive UI** — Works seamlessly on desktop and mobile

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A free [Groq API key](https://console.groq.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ai-mentor-app.git
   cd ai-mentor-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

---

## 📁 Project Structure

```
ai-mentor-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts        # AI chat endpoint
│   │   │   └── mastery/route.ts     # Answer evaluation endpoint
│   │   ├── layout.tsx               # Root layout & metadata
│   │   ├── page.tsx                 # Main page & view controller
│   │   └── globals.css
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatContainer.tsx    # Main chat UI
│   │   │   └── MessageBubble.tsx    # Individual message renderer
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx          # Navigation & progress panel
│   │   │   └── Dashboard.tsx        # Learning hub with mode cards
│   │   ├── controls/
│   │   │   ├── ChatInput.tsx        # Message input box
│   │   │   └── ModeToggle.tsx       # Overview / Deep Dive toggle
│   │   ├── TestArena.tsx            # Full quiz/test workflow
│   │   ├── QuizCard.tsx             # Individual quiz card
│   │   └── IndustryInsights.tsx     # Topic-relevant insights panel
│   └── hooks/
│       ├── useChatStore.ts          # Chat state & API calls
│       └── useTestStore.ts          # Test lifecycle & scoring
├── screenshots/                     # App screenshots (add yours here)
├── .env.local                       # Environment variables (not committed)
├── package.json
└── README.md
```

---

## 🧭 App Views

| View | Description |
|------|-------------|
| **Landing** | Hero section with features overview and CTA |
| **Dashboard** | Hub showing progress, stats, and path selection |
| **Chat** | AI tutor conversation with industry insights panel |
| **Test Arena** | Quiz mode with AI-graded answers and mastery score |

---

## 🔌 API Endpoints

### `POST /api/chat`
Handles AI chat messages. Accepts topic, message, level, and mode. Returns:
```json
{
  "response": "...",
  "progress_update": 42,
  "quiz_question": "...",
  "topic_title": "...",
  "industry_insight": "..."
}
```

### `POST /api/mastery`
Evaluates user's test answers. Returns:
```json
{
  "mastery_score": 85,
  "what_you_did_well": "...",
  "what_you_missed": "...",
  "big_tech_usage": "..."
}
```

---

## 🛠️ Built With

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | Full-stack React framework (App Router) |
| [React 19](https://react.dev/) | UI library |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Groq SDK](https://console.groq.com/) | Ultra-fast AI inference |
| [Lucide React](https://lucide.dev/) | Icon library |

---

## ⚙️ Environment Variables

| Variable | Description | Required |
|---|---|---|
| `GROQ_API_KEY` | Your Groq API key from [console.groq.com](https://console.groq.com) | ✅ Yes |

> ⚠️ Never commit your `.env.local` file. Make sure it's listed in `.gitignore`.

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  Built with ❤️ · <b>AI Mentor App</b> · Learn smarter, not harder
</div>