# Employee Kudos App

A modern internal web application for celebrating colleagues and fostering a positive workplace culture.

## Features

✨ **Give Kudos** - Select a colleague and send them a message of appreciation
📱 **Public Feed** - View all recent kudos from your team in real-time
👥 **Team Integration** - See colleague departments and build stronger relationships
⏱️ **Timestamps** - Track when kudos were given with relative time display
💾 **Persistent Storage** - Kudos are saved in localStorage and persist across sessions

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

The app will automatically reload when you make changes.

## Project Structure

```
src/
├── components/
│   ├── KudosForm.js        # Component for submitting kudos
│   ├── KudosForm.css
│   ├── KudosFeed.js        # Component for displaying kudos feed
│   └── KudosFeed.css
├── data/
│   └── mockData.js         # Mock users and storage management
├── App.js                  # Main application component
├── App.css
├── index.js               # Application entry point
└── index.css              # Global styles
```

## How to Use

1. **Give Kudos**:
   - Select a colleague from the dropdown menu
   - Write a short message of appreciation (up to 500 characters)
   - Click "Send Kudos" to submit

2. **View Kudos**:
   - Check the public feed to see all recently submitted kudos
   - See who gave kudos to whom and their appreciation messages
   - Kudos are displayed in reverse chronological order (newest first)

## Features Explained

### Kudos Form
- **Colleague Selection**: Choose from a list of team members across different departments
- **Message Input**: Write meaningful, concise messages of appreciation
- **Character Counter**: Track message length as you type
- **Success Feedback**: Confirmation message appears after successful submission

### Kudos Feed
- **Real-time Updates**: Feed updates immediately after submitting kudos
- **User Avatars**: Visual indicators for who gave the kudos
- **Department Info**: See colleague departments for better context
- **Relative Timestamps**: Time displays like "2h ago" for easy scanning
- **Message Display**: Kudos messages are highlighted for easy reading

## Technical Details

- **React 18**: Modern UI framework
- **localStorage**: Client-side data persistence
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **CSS**: Custom styling with modern flexbox layouts

## Future Enhancements

- User authentication and profiles
- Backend API integration for data persistence
- Search and filter capabilities
- Emoji reactions to kudos
- Kudos leaderboard
- Email notifications
- Kudos categories or tags
- Team/department view filters

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from create-react-app (irreversible)

## Notes

- This version uses mock data and localStorage. For production, integrate with a backend API
- User authentication should be added for a real deployment
- Consider adding data backup and export features

Enjoy spreading positivity! 🎉
