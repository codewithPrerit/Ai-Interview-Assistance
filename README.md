# AI Interview Assistant

A sophisticated AI-powered interview platform built with React, TypeScript, and Redux. Features real-time AI question generation, resume parsing, and comprehensive candidate management.

## 🚀 Features

- **Resume Upload & Parsing**: PDF/DOCX support with automatic information extraction
- **AI-Powered Interviews**: Dynamic question generation using OpenAI API
- **Real-time Timer System**: Persistent timers with auto-submission
- **Dual Interface**: Candidate portal and HR dashboard
- **Data Persistence**: IndexedDB storage for offline capability
- **Modern UI**: Built with shadcn/ui components
- **TypeScript**: Full type safety throughout the application
- **Responsive Design**: Works on all device sizes

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **State Management**: Redux Toolkit + Redux Persist
- **Database**: IndexedDB (redux-persist-indexeddb-storage)
- **UI Components**: shadcn/ui + Tailwind CSS
- **File Processing**: PDF.js for resume parsing
- **AI Integration**: OpenAI API
- **File Upload**: React-dropzone

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-interview-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Add your OpenAI API key:
   ```bash
   REACT_APP_OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

## 🔧 Configuration

### Environment Variables

- `REACT_APP_OPENAI_API_KEY`: Your OpenAI API key
- `REACT_APP_API_BASE_URL`: OpenAI API base URL (default: https://api.openai.com/v1)
- `REACT_APP_DEBUG_MODE`: Enable debug mode (development/production)

### Interview Settings

- **Question Distribution**: 2 Easy + 2 Medium + 2 Hard questions
- **Time Limits**: Easy (20s), Medium (60s), Hard (120s)
- **File Size Limit**: 5MB for resume uploads
- **Supported Formats**: PDF, DOCX

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── interview/             # Interview components
│   ├── dashboard/             # Dashboard components
│   └── common/                # Shared components
├── hooks/                     # Custom React hooks
├── store/                     # Redux store & slices
├── services/                  # API services
├── types/                     # TypeScript definitions
├── utils/                     # Utility functions
├── lib/                       # Third-party configurations
└── styles/                    # CSS styles
```

## 🎯 Usage

### For Candidates

1. **Upload Resume**: Drag and drop your PDF/DOCX resume
2. **Confirm Details**: Review extracted information and fill missing fields
3. **Start Interview**: Begin the AI-powered interview process
4. **Answer Questions**: Respond to 6 questions with time limits
5. **View Results**: Get AI evaluation and feedback

### For Interviewers

1. **View Dashboard**: See candidate statistics and overview
2. **Browse Candidates**: Search, filter, and sort candidate list
3. **Review Interviews**: Access detailed candidate responses and scores
4. **Export Data**: Download candidate information and results

## 🤖 AI Integration

### Question Generation
- Uses OpenAI GPT-4 for dynamic question generation
- Tailored for Full Stack Developer positions
- Covers React, Node.js, JavaScript, databases, and system design

### Answer Evaluation
- Real-time AI scoring (1-10 scale)
- Technical accuracy assessment
- Constructive feedback generation
- Final interview summary

## 🔒 Security & Privacy

- Client-side resume processing (no data sent to external servers)
- API keys stored in environment variables
- Local data storage with IndexedDB
- No sensitive data transmitted unnecessarily

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
vercel --prod
```

### Deploy to Netlify
```bash
netlify deploy --prod --dir=build
```

## 🧪 Testing

```bash
# Run tests
npm test

# Type checking
npm run type-check
```

## 📈 Performance

- **Bundle Size**: Optimized with code splitting
- **Loading**: Lazy loading for components
- **Persistence**: Efficient IndexedDB storage
- **Caching**: Redux state persistence

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋 Support

For support, please email support@example.com or create an issue on GitHub.

## 📚 Documentation

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Built with ❤️ using React, TypeScript, and OpenAI API

# AI Interview Platform

This is a complete AI-powered interview platform built with React, TypeScript, Redux, and TailwindCSS. It provides a dashboard for interviewers and candidates, real-time chat, resume upload and parsing, and integrates with OpenAI for smart interview features.

## Features
- Interviewer and candidate dashboards
- Real-time chat interface
- Resume upload and parsing
- Candidate statistics and details
- Timer and interview management
- Error boundaries and loading states
- Modern UI components (Radix UI, Lucide Icons)
- Persistent state with IndexedDB
- TailwindCSS for styling

## Tech Stack
- React 18
- TypeScript
- Redux Toolkit
- TailwindCSS
- Radix UI
- Lucide React
- OpenAI API
- pdfjs-dist
- redux-persist-indexeddb-storage

## Getting Started
1. Install dependencies:
   ```
   npm install --legacy-peer-deps
   ```
2. Start the development server:
   ```
   npm start
   ```

## Folder Structure
- `src/components/` - UI and dashboard components
- `src/hooks/` - Custom React hooks
- `src/services/` - API and parsing services
- `src/store/` - Redux store and slices
- `src/types/` - TypeScript type definitions
- `src/styles/` - Global styles

## Notes
- Node.js LTS v20 is recommended for compatibility.
- Custom type declaration for `redux-persist-indexeddb-storage` is included.

## License
MIT