# JobCall AI + Microsoft Call Center AI Integration

This project integrates the JobCall AI Interviewer system with Microsoft's Call Center AI to create a comprehensive voice-based AI interviewing platform.

## Architecture Overview

### Frontend (Next.js)
- **JobCall AI Interface**: Modern React/Next.js frontend for HR dashboard and candidate interviews
- **Real-time Communication**: WebSocket integration for live interview monitoring
- **Responsive Design**: Mobile-first approach with shadcn/ui components

### Backend Services
- **Next.js API Routes**: Handle interview management, templates, and reports
- **Microsoft Call Center AI**: Python FastAPI service for voice call handling
- **Z-AI SDK**: AI-powered analysis and scoring
- **Database**: Prisma ORM with SQLite for data persistence

### Voice Infrastructure
- **Azure Communication Services**: PSTN and WebRTC calling
- **Twilio Integration**: Alternative voice service provider
- **Speech Recognition**: Azure Speech Services or Whisper
- **Real-time Audio Streaming**: WebSocket-based audio handling

## Integration Points

### 1. Voice Call Integration
```
Next.js Frontend → Next.js API → Microsoft Call Center AI → Azure Communication Services
```

### 2. AI Analysis Pipeline
```
Audio Stream → Speech Recognition → Z-AI SDK → Analysis & Scoring → Database
```

### 3. Real-time Monitoring
```
Interview Session → WebSocket → Dashboard → Real-time Updates
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- Python 3.11+
- Azure Communication Services account
- Azure Cognitive Services account
- Twilio account (optional)

### Frontend Setup
```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env

# Run database migrations
npm run db:push

# Start development server
npm run dev
```

### Backend Setup (Microsoft Call Center AI)
```bash
# Navigate to call-center-ai directory
cd call-center-ai

# Install Python dependencies
pip install -r requirements.txt

# Setup configuration
cp config-local-example.yaml config-local.yaml

# Run the FastAPI server
python app/main.py
```

### Environment Variables

#### Next.js (.env)
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# Azure Services
AZURE_COMMUNICATION_SERVICES_CONNECTION_STRING=""
AZURE_COGNITIVE_SERVICES_KEY=""
AZURE_COGNITIVE_SERVICES_ENDPOINT=""

# Z-AI SDK
Z_AI_API_KEY=""
```

#### Call Center AI (config-local.yaml)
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

## API Integration

### 1. Initiating Interviews
```typescript
// Next.js API Route
export async function POST(request: Request) {
  const { candidateId, templateId } = await request.json();
  
  // Call Microsoft Call Center AI to initiate voice call
  const callResponse = await fetch(`${CALL_CENTER_AI_URL}/call`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phone_number: candidatePhone,
      bot_name: 'JobCall AI',
      bot_company: 'Your Company',
      // ... other parameters
    })
  });
  
  const callData = await callResponse.json();
  
  // Store call information in database
  await db.interview.create({
    data: {
      candidateId,
      templateId,
      callId: callData.call_id,
      status: 'IN_PROGRESS'
    }
  });
  
  return NextResponse.json(callData);
}
```

### 2. Handling Audio Streams
```typescript
// WebSocket handler for real-time audio
io.on('connection', (socket) => {
  socket.on('audio-stream', (data) => {
    // Forward audio to Microsoft Call Center AI
    // Process speech recognition
    // Analyze responses with Z-AI SDK
  });
});
```

### 3. AI Analysis Integration
```typescript
// Analyze candidate response
export async function analyzeResponse(transcript: string, question: any) {
  const zai = await ZAI.create();
  
  const analysis = await zai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: 'You are an expert interview analyst...'
      },
      {
        role: 'user',
        content: `Analyze this response to "${question.text}": ${transcript}`
      }
    ]
  });
  
  return analysis.choices[0].message.content;
}
```

## Features

### 1. Multi-Channel Support
- **PSTN Calls**: Traditional phone interviews
- **WebRTC**: Browser-based voice calls
- **Mobile App**: Native mobile integration

### 2. AI-Powered Analysis
- **Speech Recognition**: Convert audio to text
- **Sentiment Analysis**: Detect emotional tone
- **Technical Evaluation**: Assess technical knowledge
- **Communication Skills**: Evaluate clarity and confidence

### 3. Real-time Monitoring
- **Live Transcripts**: Real-time conversation display
- **Emotion Tracking**: Monitor candidate emotions
- **Score Updates**: Live scoring updates
- **Intervention Alerts**: Notify HR when needed

### 4. Comprehensive Reporting
- **Detailed Scores**: Technical and soft skills breakdown
- **Transcript Analysis**: Full conversation analysis
- **Recommendations**: AI-generated next steps
- **Export Options**: PDF, Excel, and API access

## Deployment

### Frontend Deployment
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Backend Deployment
```bash
# Deploy Microsoft Call Center AI
docker build -f cicd/Dockerfile -t call-center-ai .
docker run -p 8000:8000 call-center-ai
```

### Infrastructure as Code
The project includes Bicep templates for Azure deployment:
- `cicd/bicep/main.bicep`: Main infrastructure template
- `cicd/bicep/app.bicep`: Application-specific resources

## Monitoring and Analytics

### Application Monitoring
- **Azure Application Insights**: Performance monitoring
- **Custom Metrics**: Interview-specific metrics
- **Error Tracking**: Comprehensive error logging

### Business Analytics
- **Interview Statistics**: Completion rates, scores
- **Candidate Performance**: Trend analysis
- **ROI Metrics**: Time and cost savings

## Security Considerations

### Data Protection
- **Encryption**: End-to-end encryption for audio
- **GDPR Compliance**: Data handling regulations
- **Access Control**: Role-based permissions

### API Security
- **Authentication**: JWT-based authentication
- **Rate Limiting**: API request limits
- **Input Validation**: Comprehensive input sanitization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project combines:
- **JobCall AI**: Custom implementation (Apache-2.0)
- **Microsoft Call Center AI**: Apache-2.0 License
- **Z-AI SDK**: Commercial license

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team