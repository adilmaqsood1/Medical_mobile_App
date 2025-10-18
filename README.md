# MediAssist AI 🏥

A futuristic AI-powered medical mobile app built with React Native and TypeScript.

## Features

✅ **Symptom Checker** - Input symptoms and get AI-powered condition analysis
✅ **Drug Information Lookup** - Search drugs using OpenFDA API
✅ **Disease Database** - Searchable medical conditions with explanations
✅ **AI Health Chatbot** - Get health advice from Hugging Face AI models
✅ **Vitals Tracking** - Log blood pressure, glucose, weight, and heart rate
✅ **Emergency Contacts** - Quick-dial emergency services

## Tech Stack

- React Native 0.72
- TypeScript
- React Navigation (Bottom Tabs)
- Redux Toolkit (State Management)
- React Native Reanimated (Animations)
- React Native Paper (UI Components)
- AsyncStorage (Local Storage)
- Axios (API Calls)

## Setup Instructions

### Prerequisites
- Node.js 16+
- React Native CLI
- Android Studio (for Android) or Xcode (for iOS)

### Installation

1. Clone and install dependencies:
```bash
npm install
# or
yarn install
```

2. Install iOS dependencies (macOS only):
```bash
cd ios && pod install && cd ..
```

3. Run the app:
```bash
# Android
npm run android

# iOS
npm run ios
```

## API Configuration

### OpenFDA API
The app uses the public OpenFDA API (no key required). For production, consider rate limits.

### Hugging Face API
To enable the AI chatbot:
1. Get a free API token from https://huggingface.co
2. Add your token in `src/services/chatbotService.ts`

### Infermedica API (Optional)
For advanced symptom checking:
1. Sign up at https://infermedica.com
2. Add credentials to `src/services/symptomService.ts`

## Project Structure

```
MediAssistAI/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # Main app screens
│   ├── navigation/       # Navigation setup
│   ├── services/         # API services
│   ├── store/            # Redux store and slices
│   ├── types/            # TypeScript interfaces
│   └── utils/            # Helper functions
├── App.tsx               # Root component
└── index.js              # Entry point
```

## Medical Disclaimer

⚠️ **This app is for educational purposes only and is not a substitute for professional medical advice. Always consult a healthcare provider for medical decisions.**

## License

MIT License - Feel free to use for learning and development.
