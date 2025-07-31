# PrepWise - AI-Powered Interview Practice Platform

PrepWise is a Next.js application that helps users practice interviews with AI-powered feedback using Vapi voice agents and Google's Gemini AI.

## 🚀 Features

- **AI Voice Interviews**: Practice interviews with AI voice agents powered by Vapi
- **Smart Feedback**: Get detailed feedback and scoring using Google Gemini AI
- **Authentication**: Secure user authentication with Firebase Auth
- **Interview Management**: Track your interview history and progress
- **Multiple Interview Types**: Technical, Behavioral, and Mixed interviews
- **Technology Stack Support**: Practice for different tech stacks

## 🛠️ Tech Stack

- **Frontend**: Next.js 13+ (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Firestore (Firebase)
- **Authentication**: Firebase Auth
- **AI Services**: 
  - Vapi (Voice AI)
  - Google Gemini 2.0 Flash (Feedback Generation)
- **UI Components**: shadcn/ui

## 📋 Prerequisites

Before setting up this project, make sure you have:

- Node.js 18+ installed
- A Firebase project with Firestore enabled
- A Vapi account and API key
- A Google AI Studio account for Gemini API access

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd PrepWise
npm install
```

### 2. Firebase Setup

#### Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication and Firestore Database

#### Generate Service Account Credentials
1. In Firebase Console, go to Project Settings > Service Accounts
2. Click "Generate new private key"
3. Download the JSON file and keep it secure

#### Enable Authentication Providers
1. Go to Authentication > Sign-in method
2. Enable Email/Password authentication
3. Configure authorized domains if needed

### 3. Firestore Database Setup

#### Create Collections
Create the following collections in Firestore (they will be automatically populated when users interact with the app):

1. **interviews** collection with documents containing:
   ```javascript
   {
     userId: "string", // Automatically generated Firebase Auth UID
     role: "string",
     type: "Technical" | "Behavioral" | "Mixed",
     techstack: ["array", "of", "strings"],
     finalized: boolean,
     createdAt: timestamp
   }
   ```

2. **feedback** collection with documents containing:
   ```javascript
   {
     interviewId: "string",
     userId: "string", // Same Firebase Auth UID as above
     totalScore: number,
     categoryScores: object,
     strengths: ["array"],
     areasForImprovement: ["array"],
     finalAssessment: "string",
     createdAt: "string"
   }
   ```

**Note**: You don't need to manually add any documents to these collections. They will be automatically created when:
- Users take interviews (creates documents in `interviews` collection)
- Users complete interviews and receive feedback (creates documents in `feedback` collection)

The `userId` field is automatically populated with the Firebase Authentication UID when users sign up.

#### Create Composite Indexes (Optional)
For better performance, create these composite indexes:
1. **interviews** collection:
   - Fields: `userId` (Ascending), `finalized` (Ascending), `createdAt` (Descending)
   - Query scope: Collection

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Firebase Admin SDK (from service account JSON)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-service-account-email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour-Private-Key-Here\n-----END PRIVATE KEY-----"

# Firebase Client Configuration (from Firebase project settings)
NEXT_PUBLIC_FIREBASE_API_KEY=your-firebase-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your-measurement-id

# Vapi Configuration
VAPI_API_KEY=your-vapi-api-key

# Google AI (Gemini)
GOOGLE_GENERATIVE_AI_API_KEY=your-gemini-api-key
```

#### Getting the Environment Variables:

**Firebase Credentials:**
- Download the service account JSON from Firebase Console
- Extract `project_id`, `client_email`, and `private_key` from the JSON

**Firebase Client Configuration:**
- Go to Firebase Console > Project Settings > General
- Scroll down to "Your apps" section
- Copy the config values to your environment variables

**Vapi API Key:**
- Sign up at [Vapi](https://vapi.ai/)
- Get your API key from the dashboard

**Google Gemini API Key:**
- Go to [Google AI Studio](https://aistudio.google.com/)
- Create an API key

### 5. Firebase Client Configuration

**Important**: Your `firebase/client.ts` file is now configured to use environment variables automatically. No manual configuration needed!

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🏁 First Time Setup Checklist

After completing the installation, here's what happens:

### For You (Developer):
1. ✅ Set up Firebase project and collections (empty initially)
2. ✅ Configure environment variables
3. ✅ Run the development server
4. ✅ Deploy to production (optional)

### For Your Users:
1. **Visit the website**: Users go to your deployed application
2. **Sign Up**: Users create accounts with email/password
3. **Start Practicing**: Users can immediately start taking interviews
4. **Automatic Data Creation**: The app automatically:
   - Creates their interview records in Firestore
   - Generates and stores AI feedback
   - Tracks their progress over time

**Important**: Users never need to know about Firebase, user IDs, or database setup. Everything happens automatically through the UI!

## 📁 Project Structure

```
PrepWise/
├── app/
│   ├── (auth)/          # Authentication pages
│   ├── (root)/          # Main application pages
│   ├── api/             # API routes
│   └── globals.css      # Global styles
├── components/          # React components
├── firebase/            # Firebase configuration
├── lib/
│   ├── actions/         # Server actions
│   ├── utils.ts         # Utility functions
│   └── vapi.sdk.ts      # Vapi SDK integration
├── types/               # TypeScript type definitions
└── public/              # Static assets
```

## 🔑 Key Features Setup

### User Authentication Flow
1. **Sign Up**: New users create accounts with email/password
2. **Automatic User ID**: Firebase Auth automatically generates a unique UID for each user
3. **Database Integration**: This UID is used as the `userId` in all database operations
4. **Session Management**: Users stay logged in across browser sessions

### Authentication
- Users can sign up/sign in with email and password
- Protected routes require authentication
- User sessions are managed with Firebase Auth
- **No manual user setup required** - everything is automated

### How Data Gets Created

#### When Users Take Interviews:
1. User signs in with Firebase Auth (gets automatic UID)
2. User starts an interview through the UI
3. App automatically creates interview document in Firestore with their UID
4. No manual database entry needed

#### When Users Receive Feedback:
1. User completes an interview
2. AI generates feedback using Gemini
3. App automatically saves feedback with user's UID and interview ID
4. User can view feedback through the UI

### Voice Interviews
- Powered by Vapi voice agents
- Real-time voice interaction
- Interview transcription and recording

### AI Feedback
- Uses Google Gemini 2.0 Flash model
- Structured feedback with scoring
- Detailed assessment in multiple categories

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
Ensure your platform supports:
- Node.js 18+
- Environment variables
- API routes

## 🔧 Troubleshooting

### Common Issues

1. **Firestore Index Errors**: Create the required composite indexes in Firebase Console
2. **Authentication Issues**: Verify Firebase configuration and authorized domains
3. **API Errors**: Check that all API keys are correctly set in environment variables
4. **TypeScript Errors**: Run `npm run type-check` to identify type issues

### Debug Mode
The application includes console logging for debugging. Check browser console for detailed information.

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For issues and questions, please create an issue in the GitHub repository.

---

Built with ❤️ using Next.js, Firebase, and AI technologies.
