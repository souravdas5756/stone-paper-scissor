# 🎮 Rock Paper Scissors - Hand Gesture Game

An interactive Rock Paper Scissors game that uses your webcam and AI to recognize hand gestures in real-time!

## ✨ Features

- 🤖 **AI-Powered Gesture Recognition** - Uses TensorFlow.js and HandPose model
- 📹 **Real-time Hand Detection** - See your hand tracked live on screen
- 🎯 **Instant Gameplay** - Make gestures and play immediately
- 📊 **Score Tracking** - Keep track of wins and losses
- 🎨 **Beautiful UI** - Modern, responsive design
- 🪞 **Mirrored Camera** - Natural interaction like looking in a mirror

## 🕹️ How to Play

1. **Open the game** - Open `index.html` in a modern web browser (Chrome, Firefox, Edge)
2. **Allow camera access** - Grant permission when prompted
3. **Wait for AI to load** - The model will load automatically
4. **Click "Start Game"** - Begin a round
5. **Show your gesture** - When countdown reaches "SHOW!", make your move:
   - ✊ **Rock** - Make a fist
   - ✋ **Paper** - Open palm with all fingers extended
   - ✌️ **Scissors** - Show peace sign (index and middle finger extended)
6. **See the result** - The computer will make its choice and winner is announced!

## 🎯 Gesture Recognition Tips

For best results:
- Keep your hand clearly visible in the camera
- Position your hand in the center of the frame
- Make clear, distinct gestures
- Ensure good lighting
- Keep your hand steady during capture

## 🛠️ Technical Details

### Technologies Used
- **TensorFlow.js** - Machine learning framework
- **HandPose Model** - Hand landmark detection
- **HTML5 Canvas** - Visual hand tracking overlay
- **MediaDevices API** - Webcam access
- **Vanilla JavaScript** - Game logic and interaction

### Browser Requirements
- Modern browser with WebGL support (Chrome 80+, Firefox 75+, Edge 80+)
- Webcam/camera device
- HTTPS connection (or localhost for development)

## 🚀 Getting Started

### Option 1: Direct Open
Simply double-click `index.html` or open it in your browser.

### Option 2: Local Server (Recommended)
For best results, run a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server

# Using VS Code Live Server extension
# Right-click on index.html and select "Open with Live Server"
```

Then navigate to `http://localhost:8000` in your browser.

## 📝 Game Rules

- Rock beats Scissors
- Scissors beats Paper
- Paper beats Rock
- Same gesture = Draw

## 🎨 Customization

You can easily customize the game by editing:
- **style.css** - Change colors, sizes, animations
- **game.js** - Modify game logic, timing, gesture detection sensitivity
- **index.html** - Update text, add features

## 🐛 Troubleshooting

**Camera not working?**
- Check if camera is connected and not used by another app
- Allow camera permissions in browser settings
- Try using HTTPS or localhost

**Gestures not detected?**
- Ensure good lighting
- Move hand closer to camera
- Try making clearer gestures
- Check if hand tracking lines appear on screen

**Model loading slowly?**
- First load downloads ~5MB model
- Subsequent loads use browser cache
- Check internet connection

## 📄 License

Free to use and modify for personal and educational purposes.

## 🎉 Have Fun!

Enjoy playing Rock Paper Scissors with AI! May the best player win! 🏆
