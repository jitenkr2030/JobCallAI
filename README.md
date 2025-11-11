# JobCall AI + Microsoft Call Center AI

A comprehensive AI-powered voice interviewing platform that combines modern web technologies with Microsoft's enterprise-grade call center AI capabilities.

## 🚀 Overview

JobCall AI is a next-generation interviewing platform that leverages artificial intelligence to conduct, analyze, and score voice-based interviews. By integrating with Microsoft Call Center AI, we provide enterprise-grade voice infrastructure with a modern, user-friendly interface.

## ✨ Key Features

### 🎙️ AI-Powered Voice Interviews
- **Real-time voice interaction** with candidates
- **Multi-channel support** (PSTN, WebRTC, Browser-based)
- **Intelligent question generation** based on role and skill level
- **Adaptive difficulty** that adjusts to candidate performance

### 🧠 Advanced AI Analysis
- **Speech recognition** with high accuracy
- **Sentiment and emotion analysis** 
- **Technical knowledge evaluation**
- **Communication skills assessment**
- **Confidence and clarity scoring**

### 📊 Comprehensive Reporting
- **Detailed score breakdowns** (technical + soft skills)
- **Full interview transcripts** with timestamps
- **AI-generated recommendations** and next steps
- **Export capabilities** (PDF, Excel, API)
- **Performance analytics** and trends

### 🔄 Real-time Monitoring
- **Live interview monitoring** for HR teams
- **Real-time emotion tracking**
- **Intervention alerts** when needed
- **Live transcript viewing**
- **Performance dashboards**

## 🏗️ Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Next.js App   │    │  API Gateway     │    │  Microsoft CCAI │
│   (Frontend)    │◄──►│  (Next.js API)   │◄──►│  (Python/FastAPI)│
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         │                       ▼                       ▼
         │              ┌─────────────────┐    ┌─────────────────┐
         │              │   Database      │    │ Azure Services  │
         │              │   (Prisma/SQLite)│    │ (Comm/Cognitive)│
         │              └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Z-AI SDK      │    │   WebSocket     │    │   Twilio        │
│   (Analysis)    │    │   (Real-time)   │    │   (Backup)      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** with App Router
- **TypeScript 5** for type safety
- **Tailwind CSS 4** for styling
- **shadcn/ui** component library
- **Framer Motion** for animations
- **Socket.io** for real-time communication

### Backend
- **Next.js API Routes** for REST APIs
- **Microsoft Call Center AI** (Python/FastAPI)
- **Prisma ORM** with SQLite
- **Z-AI SDK** for AI analysis
- **Socket.io** for WebSocket support

### Infrastructure
- **Azure Communication Services** for voice calls
- **Azure Cognitive Services** for speech recognition
- **Twilio** as backup voice provider
- **Redis** for caching (optional)
- **Docker** for containerization

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- Azure Communication Services account
- Azure Cognitive Services account
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/jobcall-ai.git
cd jobcall-ai
```

2. **Clone Microsoft Call Center AI**
```bash
git clone https://github.com/microsoft/call-center-ai.git
```

3. **Install Frontend Dependencies**
```bash
npm install
```

4. **Install Backend Dependencies**
```bash
cd call-center-ai
pip install -r requirements.txt
```

5. **Setup Environment Variables**
```bash
# Frontend (.env)
cp .env.example .env

# Backend (call-center-ai)
cp config-local-example.yaml config-local.yaml
```

6. **Setup Database**
```bash
npm run db:push
```

### Configuration

#### Frontend Environment (.env)
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"

# Azure Services
AZURE_COMMUNICATION_SERVICES_CONNECTION_STRING=""
AZURE_COGNITIVE_SERVICES_KEY=""
AZURE_COGNITIVE_SERVICES_ENDPOINT=""

# Z-AI SDK
Z_AI_API_KEY=""

# Microsoft Call Center AI
CALL_CENTER_AI_URL="http://localhost:8000"
```

#### Backend Configuration (config-local.yaml)
```yaml
version: "1.0.0"
public_domain: "http://localhost:3000"

communication_services:
  connection_string: ""

cognitive_service:
  endpoint: ""
  key: ""

# ... other configurations
```

### Running the Application

1. **Start the Frontend**
```bash
npm run dev
```

2. **Start Microsoft Call Center AI**
```bash
cd call-center-ai
python app/main.py
```

3. **Access the Application**
- Frontend: http://localhost:3000
- API Documentation: http://localhost:8000/docs
- Monitoring Dashboard: http://localhost:3000/monitoring

## 📱 Application Features

### 1. Landing Page
- Product overview and features
- Call-to-action buttons
- Responsive design

### 2. HR Admin Dashboard
- Interview management
- Template creation
- Candidate management
- Analytics and reporting

### 3. Candidate Interview Interface
- Voice call simulation
- Real-time feedback
- Progress tracking
- Question navigation

### 4. Real-time Monitoring
- Live call monitoring
- Emotion tracking
- Transcript viewing
- Intervention capabilities

### 5. Interview Reports
- Detailed scoring breakdown
- AI-generated insights
- Export functionality
- Performance trends

## 🔌 API Integration

### Initiating Interviews
```typescript
const response = await fetch('/api/call-center-ai', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    candidateId: '123',
    templateId: '456',
    phone_number: '+1234567890',
    bot_name: 'JobCall AI',
    bot_company: 'Your Company'
  })
});
```

### Real-time Updates
```typescript
socket.on('call-update', (data) => {
  console.log('Call status:', data.status);
  console.log('Current score:', data.score);
});
```

### AI Analysis
```typescript
const analysis = await fetch('/api/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    transcript: 'Candidate response...',
    question: { text: 'Question text...', type: 'TECHNICAL' },
    candidateInfo: { name: 'John Doe', role: 'Developer' }
  })
});
```

## 🚀 Deployment

### Frontend Deployment
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Backend Deployment
```bash
# Build Docker image
docker build -f cicd/Dockerfile -t call-center-ai .

# Run container
docker run -p 8000:8000 call-center-ai
```

### Azure Deployment
The project includes Bicep templates for Azure deployment:
```bash
# Deploy to Azure
az deployment group create \
  --resource-group myResourceGroup \
  --template-file cicd/bicep/main.bicep
```

## 🔒 Security Considerations

### Data Protection
- **End-to-end encryption** for all audio data
- **GDPR compliance** for data handling
- **Secure storage** of sensitive information
- **Access controls** and authentication

### API Security
- **JWT-based authentication**
- **Rate limiting** and throttling
- **Input validation** and sanitization
- **CORS** configuration
- **HTTPS** enforcement

## 📈 Monitoring & Analytics

### Application Monitoring
- **Azure Application Insights** integration
- **Custom metrics** for interviews
- **Error tracking** and alerting
- **Performance monitoring**

### Business Analytics
- **Interview completion rates**
- **Candidate performance trends**
- **Time and cost savings**
- **ROI metrics**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project combines multiple open-source components:

- **JobCall AI**: Custom implementation (Apache-2.0)
- **Microsoft Call Center AI**: Apache-2.0 License
- **Z-AI SDK**: Commercial license
- **Other components**: respective open-source licenses

## 🆘 Support

For support and questions:

- **Documentation**: Check the `/docs` folder
- **Issues**: Create an issue on GitHub
- **Discussions**: Join our community discussions
- **Email**: contact@jobcall-ai.com

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Basic interview functionality
- ✅ AI analysis integration
- ✅ Real-time monitoring
- ✅ Microsoft Call Center AI integration

### Phase 2 (Q1 2024)
- 🔄 Multi-language support
- 🔄 Advanced emotion analysis
- 🔄 Mobile app development
- 🔄 Enhanced reporting

### Phase 3 (Q2 2024)
- 🔄 Machine learning improvements
- 🔄 Integration with ATS systems
- 🔄 Advanced analytics dashboard
- 🔄 API for third-party integrations

### Phase 4 (Q3 2024)
- 🔄 Enterprise features
- 🔄 Advanced security features
- 🔄 Scalability improvements
- 🔄 Global deployment

---

**Built with ❤️ by the JobCall AI team**

*Transforming hiring through artificial intelligence*