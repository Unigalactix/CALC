# iPhone-Like Scientific Calculator & Unit Converter

**Live Demo:** [rajeshcalc.netlify.app](https://rajeshcalc.netlify.app)

## Overview
This project is a high-fidelity web-based calculator that mimics the aesthetic and user experience of the native iOS Calculator. It extends the core functionality by integrating a **Scientific Mode** (accessible via a toggle) and a comprehensive **Unit Converter** for everyday conversions.

The application is built using pure **HTML5, CSS3, and Vanilla JavaScript (ES6+)**, ensuring lightweight performance, zero dependencies, and easy deployment.

## Features

### 1. Basic Calculator
- **iOS Aesthetic**: Dark theme, circular buttons, and fluent animations that replicate the premium feel of an iPhone.
- **Arithmetic Operations**: Addition, Subtraction, Multiplication, Division.
- **Standard Functions**: Percentage (`%`), Negation (`+/-`), Decimal handling.

### 2. Scientific Calculator
- **Expandable UI**: A "Scientific" toggle expands the interface to reveal advanced mathematical keys.
- **Advanced Math**:
  - Trigonometry (`sin`, `cos`, `tan`) with Degree/Radian support.
  - Logarithms (`log`, `ln`).
  - Exponentials (`eˣ`, `x²`, `x³`).
  - Roots (`√`).
  - Constants (`π`, `e`).

### 3. Unit Converter
- **Integrated Overlay**: Accessed via the "Units" button.
- **Categories**:
  - Length (m, km, ft, mi, etc.)
  - Mass (kg, lb, oz, g)
  - Temperature (Celsius, Fahrenheit, Kelvin)
  - Speed (m/s, km/h, mph, knots)
- **Real-time Conversion**: Results update instantly as you type.

### 4. Calculation History
- **Session History**: Tracks all calculations performed in the current session.
- **Interactive**: Click on a history item to recall the result back into the display.
- **Drawer UI**: Stored in a collapsible sidebar for a clean main interface.

### 5. Theme Switcher
- **Light/Dark Mode**: Toggle between the classic Dark Mode and a crisp Light Mode.
- **Dynamic Styling**: All elements (keys, modal, drawer) adapt to the selected theme.

## Project Structure
```text
/
├── index.html          # Main application structure
├── css/
│   └── style.css       # Styling (Theming, Layouts)
└── js/
    ├── app.js          # Controller & History/Theme Logic
    ├── calculator.js   # Math Logic
    └── converter.js    # Unit Conversion Logic
```

## Setup & Usage
1. **Download/Clone** the repository.
2. Open `index.html` in any modern web browser (Chrome, Safari, Edge, Firefox).
3. No build steps or `npm install` required.

## Customization
- **Colors**: Edit the CSS variables in `css/style.css` (e.g., `--btn-orange`, `--ios-bg`) to change the theme.
- **Units**: Add new unit definitions in `js/converter.js` under the `unitDefinitions` object.

## License
MIT License. Free to use and modify.
