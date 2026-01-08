# Technical Specifications

## Project Identity
- **Name**: Web-Based Scientific Calculator & Unit Converter
- **Version**: 1.0.0
- **Type**: Single Page Application (SPA)

## Technology Stack
- **Frontend**: HTML5, CSS3
- **Logic**: Vanilla JavaScript (ES6+)
- **Frameworks/Libraries**: None (Zero-dependency architecture)

## Architecture

The application roughly follows a **Model-View-Controller (MVC)** pattern separation:

1.  **View (HTML/CSS)**:
    -   `index.html` defines the layout structure and semantic elements.
    -   `style.css` handles the "View" logic, including responsiveness (media queries), Flexbox/Grid layouts, and visual states (`.expanded`, `.visible`).
    -   Uses CSS Variables (`:root`) for theming to ensure consistency.

2.  **Model (JS Classes)**:
    -   **`Calculator` Class (`js/calculator.js`)**: Encapsulates the state of the calculation (`currentValue`, `operator`, `firstOperand`). It handles pure mathematical logic and state transitions (e.g., `waitingForSecondOperand`).
    -   **`UnitConverter` Class (`js/converter.js`)**: Contains the data models for unit definitions (`unitDefinitions`) and conversion methods (`convert`, `convertTemp`). It is stateless regarding UI, serving purely as a utility.

3.  **Controller (`js/app.js`)**:
    -   Initializes the application.
    -   Attaches Event Listeners to the DOM.
    -   Mediates between user actions (clicks) and the Model methods.
    -   Updates the View (Display Screen, Modal visibility) based on the Model's return values.

## Key Components Implementation

### 1. Calculator Engine
-   **Immediate Execution Logic**: Mimics standard physical calculators where operations execute sequentially unless grouped.
-   **Floating Point Handling**: Uses JavaScript's `Number` type (IEEE 754). *Note: Standard JS precision limitations apply.*
-   **Scientific Functions**: Utilizes the `Math` object (`Math.sin`, `Math.log10`, etc.). Trigonometry functions include a helper `toRad()` to convert degrees to radians if selected.

### 2. Unit Converter System
-   **Data Structure**: A dictionary-based configuration object allows for O(1) lookups for conversion factors.
-   **Base Unit Normalization**: All conversions follow the path: `Input Unit -> Base Unit -> Output Unit`. This reduces the number of required conversion formulas from `n²` to `2n`.
-   **Special Handling**: Temperature requires an offset formula `(val - offset) * factor`. This is handled by a dedicated `convertTemp` method.

### 3. UI/UX Design System
-   **Glassmorphism**: Used in the Unit Converter modal (`backdrop-filter: blur(10px)`) to provide context persistence.
-   **Grid Layout**: The keypad uses `display: grid` with `repeat(4, 1fr)` for perfect alignment. The scientific expansion works by widening the container and revealing a hidden grid track or flexible container.
-   **Responsiveness**:
    -   **Mobile**: Default view.
    -   **Desktop/Tablet**: Capable of handling the expanded width without breaking layout.

### 4. Calculation History
-   **Data Structure**: An Array of Objects `[{ eq: "2 + 2", res: 4, id: 12345 }]`.
-   **State Management**: Session-based (in-memory).
-   **Callback Pattern**: The `Calculator` class exposes a `setHistoryCallback` method, decoupling logic from the UI. When a calculation completes, it triggers this callback to update the UI controller.

### 5. Theming System
-   **CSS Variables**: Theming is handled entirely via CSS Custom Properties (`--ios-bg`, `--ios-text`).
-   **Class Toggling**: Toggling the `.light-theme` class on the `<body>` element redefines these variables, instantly repainting the application without complex JS logic.

## Performance & Scalability
-   **Load Time**: Extremely fast (<100ms) due to lack of heavy bundles.
-   **Memory**: Minimal footprint. Objects are instantiated once.
-   **Scalability**: New units can be added by simply appending to the `unitDefinitions` object in `js/converter.js`. No logic changes required for standard linear units.

## Future Constraints / Considerations
-   **Precision**: For financial or high-precision scientific usage, a library like `Decimal.js` would need to be integrated to solve floating-point errors (e.g., `0.1 + 0.2`).
-   **History**: Currently, no calculation history is stored. LocalStorage could be implemented to persist state across reloads.
