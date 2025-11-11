# Company Email Finder

A professional React application that uses Google's Gemini AI to find employee email addresses for any company. Built with React, Vite, and Tailwind CSS.

## Features

- 🔍 AI-powered email search using Google Gemini
- 🎨 Clean, professional UI with Tailwind CSS
- 📋 One-click email copying
- 🔐 Secure API key handling
- 📱 Responsive design
- ⚡ Fast performance with Vite

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Get Google Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the API key for use in the application

### 3. Environment Variables (Optional)
You can either:
- Enter your API key directly in the application UI, or
- Set it as an environment variable in `.env`:
```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

### 4. Run the Application
```bash
npm run dev
```

## Usage

1. **Enter API Key**: Paste your Google Gemini API key in the provided field
2. **Enter Company Name**: Type the name of the company you want to find emails for
3. **Search**: Click the "Find Emails" button to start the AI search
4. **Copy Results**: Click the copy button next to any email to copy it to your clipboard

## Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS
- **AI Integration**: Google Gemini AI
- **Build Tool**: Vite
- **Linting**: ESLint

## Project Structure

```
src/
├── components/
│   └── EmailFinder.jsx    # Main email finder component
├── App.jsx                # Main app component
├── index.css              # Global styles with Tailwind
└── main.jsx               # App entry point
```

## Important Notes

⚠️ **Legal Disclaimer**: This tool uses AI to search for publicly available email information. Always:
- Respect privacy laws and regulations (GDPR, CCPA, etc.)
- Follow company policies when using found email addresses
- Use information ethically and responsibly
- Verify the accuracy of AI-generated results

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This project is for educational and professional use. Please ensure compliance with all applicable laws and regulations when using this tool.
