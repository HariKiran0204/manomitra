# ManoMitra 🌿

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21+-blue.svg)](https://expressjs.com/)

> An AI-powered mental wellness web experience designed to make emotional health feel approachable, warm, and interactive.

![ManoMitra Preview](docs/media/manomitra-preview.gif)

## ✨ Overview

ManoMitra is a curated showcase of a mental wellness companion that combines guided self-reflection, supportive AI interactions, and personalized mood-based recommendations. Built as a portfolio project, it demonstrates modern web development practices while prioritizing user empathy and accessibility.

This repository presents the polished, production-ready version of the app, with all sensitive data removed and legacy prototypes archived for a clean, professional presentation.

## 🌟 Why ManoMitra?

In a world where mental health conversations are often clinical and intimidating, ManoMitra takes a different approach. Inspired by the Sanskrit word "Mano" (mind) and "Mitra" (friend), this app embodies the philosophy that emotional wellness should feel like talking to a trusted friend over chai.

**The Problem**: Traditional mental health apps can feel cold and transactional. Many require subscriptions, collect personal data, or use complex jargon that alienates users.

**The Solution**: A warm, accessible, and completely private wellness companion that:
- Speaks in everyday language
- Offers culturally relevant recommendations (Indian cuisine, music, literature)
- Runs entirely on your device—no data leaves your browser
- Costs nothing to use

This project showcases how technology can make mental health support feel human, approachable, and culturally sensitive.

## 🚀 Key Features

- **🧠 Guided Wellness Survey**: 10 thoughtfully crafted questions with progress tracking, visual results charts, and personalized insights based on your responses
- **🎵 Mood-Based Recommendations**: Dynamic suggestions for food (khichdi when anxious, chai when stressed), music (classical ragas, Bollywood tracks), and reading (books by Indian authors like "Ikigai" or "Atomic Habits")
- **🤖 Supportive AI Assistant**: Local rule-based conversational interface with emotion-matched responses for anxiety, sadness, burnout, anger, and happiness—all running client-side for complete privacy
- **📱 Responsive Design**: Mobile-first approach with clean, calming aesthetics using soft colors and gentle animations
- **🔒 Privacy-Focused**: No data collection, no external APIs, runs entirely in your browser—your mental health data stays yours

## 📸 Screenshots & Demo

### Demo Video
[![ManoMitra Demo](docs/media/manomitra-preview.gif)](docs/media/manomitra-demo.mp4)

### App Screenshots

| Landing Page | Wellness Survey | AI Assistant |
|--------------|----------------|--------------|
| ![Landing](docs/screenshots/landing.jpg) | ![Survey](docs/screenshots/survey.jpg) | ![Assistant](docs/screenshots/assistant.jpg) |

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js with Express
- **Visualization**: Chart.js for survey results
- **Deployment**: Ready for static hosting or server deployment

## 📁 Project Structure

```
manomitra/
├── app/                    # Main web application
│   ├── index.html         # Landing page with mood tracker
│   ├── survey.html        # Wellness assessment interface
│   ├── chatbot.html       # AI assistant demo
│   ├── *.css & *.js       # Styles and client-side logic
│   ├── images/            # UI assets and icons
│   └── memes/             # 300+ motivational meme collection
├── docs/
│   ├── media/             # Demo video & preview GIF
│   └── screenshots/       # README images
├── server.js              # Express server (static file serving)
├── package.json           # Dependencies and scripts
├── .env.example           # Environment variables template
└── README.md
```

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js 18+ installed

### Installation & Run

```bash
# Clone the repository
git clone https://github.com/yourusername/manomitra.git
cd manomitra

# Install dependencies
npm install

# Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Development Notes

- **Security**: All API keys and credentials have been removed or replaced with placeholders
- **Demo Mode**: The assistant runs locally without external dependencies
- **Legacy Code**: Older prototypes are preserved in `docs/legacy/` for reference
- **Modular Design**: Clean separation of concerns for easy maintenance

## 🤝 Contributing

This is a showcase project, but feel free to:
- Report bugs or suggest improvements
- Fork and adapt for your own wellness projects
- Share feedback on the user experience

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.

---

*Built with ❤️ for mental wellness awareness*

