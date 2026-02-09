# Student Management Bot - ChatGPT Interface

A modern ChatGPT-like interface for your student-management-bot API.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure your API endpoint in `.env.local`:
```
STUDENT_BOT_API_URL=http://your-api-url/chat
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- ChatGPT-like interface
- Real-time messaging
- Message history
- Responsive design
- Loading states

## API Integration

Update the `STUDENT_BOT_API_URL` in `.env.local` to point to your student-management-bot API endpoint.

The API expects:
- POST request to `/api/chat`
- Body: `{ message: string, history: Message[] }`
- Response: `{ response: string }`
