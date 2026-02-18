# AI Mock Interviewer

A full-stack MERN application designed to simulate technical interviews using Generative AI. This platform enables users to practice role-specific technical questions with real-time feedback, utilizing Google's Gemini API for dynamic content generation and evaluation.

## Project Overview

The AI Mock Interviewer addresses the need for on-demand technical interview practice. It distinguishes itself through a hybrid architecture that combines the creative capabilities of Large Language Models (LLMs) for question generation with deterministic logic for objective grading.

**Key capabilities include:**

* **Dynamic Content:** Generates unique interview sessions based on the user's selected role (e.g., Frontend Developer, DevOps, ML Engineer).
* **Hybrid Evaluation System:**
* **Quantitative Grading:** Instant, server-side validation for Multiple Choice Questions (MCQ) to ensure zero latency.
* **Qualitative Analysis:** AI-driven assessment for Elaborative answers, providing contextual feedback and ideal solution comparisons.


* **Customizable Parameters:** Users can configure interview type (MCQ vs. Elaborative) and session length (5, 10, or 15 questions).

## Technical Architecture

The application is built on the MERN stack (MongoDB, Express, React, Node.js) with a focus on modular design and performance optimization.

### Tech Stack

* **Frontend:** React.js (Vite), Material UI (MUI), Framer Motion
* **Backend:** Node.js, Express.js
* **AI Integration:** Google Gemini API (`gemini-pro` model)
* **State Management:** React Hooks
* **HTTP Client:** Axios

### Key Features Implementation

1. **Intelligent Prompt Engineering:** The backend utilizes optimized prompts to enforce strict JSON output from the AI, ensuring consistent data parsing and application stability.
2. **Resilient Error Handling:** Includes a custom JSON extraction utility to sanitize AI responses and fallbacks for quota limits.
3. **Perceived Performance Optimization:** A custom "Terminal" loading component visualizes backend processes (e.g., "Analyzing Role", "Curating Questions") to manage user wait times during API calls.

## Installation & Setup

Follow these steps to set up the project locally.

### Prerequisites

* Node.js (v14 or higher)
* npm or yarn
* A Google Gemini API Key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-mock-interviewer.git
cd ai-mock-interviewer

```

### 2. Backend Configuration

Navigate to the server directory and install dependencies:

```bash
cd server
npm install

```

Create a `.env` file in the `server` directory and add your API credentials:

```env
PORT=5000
GEMINI_API_KEY=your_google_gemini_api_key_here

```

Start the backend server:

```bash
node server.js

```

*The server will start on port 5000.*

### 3. Frontend Configuration

Open a new terminal, navigate to the client directory, and install dependencies:

```bash
cd client
npm install

```

Start the React development server:

```bash
npm run dev

```

*The application will launch in your default browser at http://localhost:5173.*

## Usage Guide

1. **Configuration:** Upon launching, select your target job role from the dropdown menu.
2. **Customization:** Choose your preferred interview format (Multiple Choice or Elaborative) and the number of questions.
3. **Interview:**
* For **MCQ**, select the radio button corresponding to your answer.
* For **Elaborative**, type your answer in the text field.


4. **Submission:** Click "Submit Interview" to receive an immediate score and detailed feedback.

## Project Structure

```text
ai-mock-interviewer/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # UI Components (QuestionCard, LoadingTerminal)
│   │   ├── services/       # API integration (Axios)
│   │   └── App.jsx         # Main application logic
│   └── public/             # Static assets (background video)
├── server/                 # Node.js Backend
│   ├── server.js           # Express server & AI logic
│   └── package.json        # Backend dependencies
└── README.md               # Project documentation

```

## Future Enhancements

* **Database Integration:** Implementation of MongoDB to persist user history and track progress over time.
* **Voice Interface:** Integration of the Web Speech API to support voice-based answers for a realistic interview experience.
* **Resume Parsing:** Feature to upload PDF resumes for personalized question generation based on specific projects and skills.

## License

This project is licensed under the MIT License. See the LICENSE file for details.