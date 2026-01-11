# Voice Call Web Interface

A standalone web interface for voice calls using Retell AI that can be embedded in a React Native WebView.

## Features

- ✅ Real-time voice calls with Retell AI
- ✅ Live transcript display
- ✅ Animated voice wave visualization
- ✅ PostMessage communication with React Native
- ✅ Mock data for local testing
- ✅ Responsive design
- ✅ Ready for Vercel deployment

## Development

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Deployment to Vercel

1. Push this folder to a GitHub repository
2. Go to [Vercel](https://vercel.com)
3. Import the repository
4. Set the root directory to `voice-call-web`
5. Deploy

Or use Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Integration with React Native

### WebView Setup

```tsx
import { WebView } from "react-native-webview";

<WebView
  source={{ uri: "https://your-vercel-url.vercel.app" }}
  onMessage={(event) => {
    const data = JSON.parse(event.nativeEvent.data);
    if (data.type === "WEB_READY") {
      // Send call data to web view
      webViewRef.current?.postMessage(
        JSON.stringify({
          type: "INIT_CALL_DATA",
          payload: {
            agentId: therapist.agent_id,
            accessToken: "your-access-token",
            therapist: {
              name: therapist.name,
              avatar: therapist.avatar,
              specialty: therapist.specialty[0],
              agent_id: therapist.agent_id,
            },
          },
        })
      );
    }
  }}
/>;
```

### PostMessage Protocol

#### From React Native to Web

```javascript
{
  type: 'INIT_CALL_DATA',
  payload: {
    agentId: string,
    accessToken: string,
    therapist: {
      name: string,
      avatar: string,
      specialty: string,
      agent_id: string,
    }
  }
}
```

#### From Web to React Native

```javascript
{
  type: "WEB_READY";
}
```

## Mock Data

The web app includes mock data for testing without React Native:

- Agent ID: `agent_123456789`
- Mock access token included
- Sample therapist profile
- Avatar from pravatar.cc

When deployed, this mock data will be replaced by real data sent via postMessage.

## Technologies

- React 18
- TypeScript
- Vite
- Retell Client JS SDK
- CSS3 Animations

## License

Proprietary
