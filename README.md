# Growth Tracker

A visual progress tracking dashboard built with Next.js 14, TypeScript, and TailwindCSS. Track your habits and goals with a beautiful heatmap-style grid interface.

## Features

- 📊 **Visual Progress Grid**: Color-coded cells showing your daily progress intensity
- 🎯 **Task Management**: Add, edit, and organize your tracking tasks
- 📅 **Calendar Views**: Switch between week and month views
- 🌙 **Theme Support**: Light and dark theme toggle
- 💾 **Data Persistence**: All data saved locally in your browser
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- ⌨️ **Keyboard Shortcuts**: Quick navigation and task management

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: React Context API
- **Data Storage**: Local Storage

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd growth-tracker
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Usage

1. **Add Tasks**: Click the "+" button to add new tracking tasks
2. **Track Progress**: Click on grid cells to cycle through intensity levels (0-5)
3. **Switch Views**: Use the Month/Week toggle to change calendar view
4. **Change Theme**: Use the theme toggle in the header
5. **Load Sample Data**: Use the "Load Sample Data" button to see example data

## Keyboard Shortcuts

- `N` - Add new task
- `E` - Edit selected task
- `D` - Delete selected task
- `S` - Open settings
- `?` - Show keyboard shortcuts

## Deployment

This project is configured for easy deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.