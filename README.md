# Laptop Price Predictor

A futuristic Flask web application that predicts laptop prices using machine learning. Features a stunning cyberpunk-inspired UI with animated price predictions.

## Features

- 🎯 **Machine Learning Prediction**: Uses a pre-trained model to predict laptop prices
- 🎨 **Futuristic UI**: Purple-black-red gradient design with neon glow effects
- ✨ **Animated Predictions**: Typewriter-style price reveal with sound effects
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🎮 **Interactive Elements**: Smooth hover animations and form validation
- 🔧 **Easy Setup**: Simple installation and configuration

## Tech Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Machine Learning**: scikit-learn (pre-trained model)
- **Styling**: Custom CSS with glassmorphism effects
- **Fonts**: Orbitron (for tech feel), Poppins (for readability)

## Installation

1. **Clone or download the project files**

2. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Ensure your model file is in place**:
   - The `predictor.pickle` file should be in the `model/` directory

## Usage

1. **Start the Flask application**:
   ```bash
   python app.py
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:5000
   ```

3. **Fill in the laptop specifications**:
   - RAM (GB)
   - Weight (kg)
   - Company (dropdown)
   - Type Name (dropdown)
   - Operating System (dropdown)
   - CPU (dropdown)
   - GPU (dropdown)
   - Touchscreen (checkbox)
   - IPS Display (checkbox)

4. **Click "Predict Price"** to see the animated prediction

## File Structure

```
website/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── model/
│   └── predictor.pickle  # Pre-trained ML model
├── templates/
│   └── index.html        # Main HTML template
└── static/
    ├── style.css         # CSS styles
    └── script.js         # JavaScript functionality
```

## Features in Detail

### UI/UX Features
- **Gradient Background**: Diagonal purple-black-red gradient
- **Glassmorphism**: Semi-transparent form elements with blur effects
- **Neon Glow**: Glowing borders and text effects
- **Smooth Animations**: Hover effects, form transitions, and loading states
- **Typography**: Orbitron font for headings, Poppins for body text

### Interactive Features
- **Form Validation**: Real-time validation with visual feedback
- **Loading States**: Animated loading indicator during prediction
- **Error Handling**: User-friendly error messages
- **Keyboard Shortcuts**: Ctrl+Enter to submit, Escape to reset
- **Responsive Design**: Optimized for all screen sizes

### Animation Features
- **Typing Effect**: Character-by-character price reveal
- **Sound Effects**: Optional typing sounds (Web Audio API)
- **Pulse Effects**: Glowing animations during prediction
- **Smooth Transitions**: Fade-in/out effects for all elements

## Customization

### Colors
The color scheme can be modified in `static/style.css`:
- Primary gradient: `#4b0082` (purple) → `#000000` (black) → `#dc143c` (red)
- Neon accent: `#ff00ff` (magenta)
- Secondary accent: `#00ffff` (cyan)

### Animations
Animation speeds and effects can be adjusted in the CSS file:
- Typing speed: Modify `typingSpeed` in `script.js`
- Glow intensity: Adjust opacity values in CSS
- Transition timing: Modify `transition` properties

## Troubleshooting

### Common Issues

1. **Model not found**: Ensure `predictor.pickle` is in the `model/` directory
2. **Port already in use**: Change the port in `app.py` (line 58)
3. **Audio not working**: Browsers require user interaction before playing audio
4. **Styling issues**: Clear browser cache or check CSS file paths

### Model Compatibility
The current implementation uses simple hash-based encoding for categorical variables. You may need to adjust the feature preprocessing in `app.py` to match your specific model's requirements.

## Browser Support

- ✅ Chrome/Chromium (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (limited support)

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve the application.

---

**Enjoy predicting laptop prices with style! 🚀** 