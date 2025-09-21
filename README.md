# 🚢 Captain's Log

<div align="center">

![Captain's Log Banner](https://img.shields.io/badge/⚓-Captain's%20Log-8b6642?style=for-the-badge&logo=anchor)

**A beautifully crafted nautical-themed todo application built with Electron**

[![Electron](https://img.shields.io/badge/Electron-38.1.2-47848f?style=flat-square&logo=electron)](https://electronjs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Modern-1572b6?style=flat-square&logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

_Set sail on your productivity journey with this elegant pirate-themed task manager_

</div>

## ✨ Features

### 🎨 **Beautiful Design**

- **Vintage Parchment Theme** - Warm browns and beiges create an authentic nautical feel
- **Pirata One Typography** - Custom pirate-style fonts for immersive experience
- **Animated Progress Bar** - Watch your daily progress with smooth shimmer effects
- **Custom Title Bar** - Frameless window with themed minimize/close buttons

### 📅 **Smart Date Display**

- **Live Date Card** - Automatically shows current day, date, and month
- **Elegant Circle Design** - Day number displayed in a styled brown circle
- **Dynamic Updates** - Always shows the current date when you open the app

### 📊 **Progress Tracking**

- **Visual Progress Bar** - See your completion percentage at a glance
- **Real-time Updates** - Progress animates smoothly as you complete tasks
- **Motivational Messaging** - Nautical-themed completion messages

### 🗒️ **Task Management**

- **Click to Complete** - Simple one-click task completion
- **Persistent Storage** - Tasks saved locally using localStorage
- **Parchment Paper Style** - Tasks displayed on textured paper background
- **Leaf Bullet Points** - Custom styled task indicators

### ⌨️ **Keyboard Shortcuts**

- **Enter** - Add new task
- **D** - Show daily status (when not typing)
- **Escape** - Close modal dialogs

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/captains-log.git
   cd captains-log
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Launch the application**
   ```bash
   npm start
   ```

## 🎮 How to Use

### Adding Tasks

1. Type your task in the **"Write your task here..."** input field
2. Press **Enter** or click the **+** button
3. Your task appears in the parchment paper list below

### Completing Tasks

- **Click anywhere on a task** to mark it as complete
- Completed tasks show with a strikethrough effect
- Progress bar updates automatically

### Daily Status

- Click **"Finish the Day"** button for a summary
- Press **D** key for quick access to daily report
- Get motivational messages based on your completion rate

### Window Controls

- **Minimize** - Click the **–** button in the title bar
- **Close** - Click the **×** button in the title bar
- **Move Window** - Drag anywhere on the title bar

## 🛠️ Technical Details

### Built With

- **[Electron](https://electronjs.org/)** - Cross-platform desktop app framework
- **Vanilla JavaScript** - Pure JS for optimal performance
- **CSS3** - Modern styling with gradients and animations
- **HTML5** - Semantic markup structure

### Architecture

```
Captain's Log/
├── main.js          # Electron main process
├── preload.js       # Secure IPC bridge
├── index.html       # Application UI structure
├── styles.css       # Nautical theme styling
├── script.js        # Application logic
└── package.json     # Project configuration
```

### Key Features Implementation

- **Custom Title Bar** - Frameless window with CSS-styled controls
- **IPC Communication** - Secure renderer-to-main process messaging
- **Local Storage** - Persistent task data without external dependencies
- **Responsive Design** - Optimized for the desktop experience

## 🎨 Color Palette

The app uses a carefully crafted nautical color scheme:

| Color           | Hex       | Usage                 |
| --------------- | --------- | --------------------- |
| Dark Brown      | `#2c1810` | Background, title bar |
| Medium Brown    | `#4a3426` | Gradients, accents    |
| Light Brown     | `#8b6642` | Buttons, progress bar |
| Brown Accent    | `#a67c52` | Borders, highlights   |
| Parchment       | `#f4e6d3` | Cards, input fields   |
| Parchment Light | `#f0e1c9` | Gradients             |
| Parchment Edge  | `#c9b99e` | Borders               |
| Ink             | `#c4823c` | Text color            |

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style
- Test your changes thoroughly
- Update documentation as needed
- Maintain the nautical theme consistency

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Ladarria Holley**

- GitHub: [@lholley21](https://github.com/lholley21)

## 🙏 Acknowledgments

- **Google Fonts** - For the beautiful Pirata One and Crimson Text fonts
- **Electron Community** - For the amazing framework and documentation
- **Maritime History** - For inspiration in creating an authentic nautical experience

## 📸 Screenshots

![Captain's Log](Screenshot.png)

---

<div align="center">

**⚓ Set sail on your productivity journey! ⚓**

_Made with ❤️ by Ladarria Holley_

</div>
