# NPM Output Reproduction Project

This project is designed to reproduce issues in the WebStorm Run tool window when running NPM scripts that have no specialized integration.

## Setup

1. Open this directory in WebStorm.
2. Run `npm install` (though most scripts work without it as they use plain `node`).

## How to Reproduce

1. Open the **NPM tool window**.
2. Locate the scripts defined in `package.json`.
3. Run the following scripts by double-clicking them or using the "Run" action:

### 1. `test:jest`
This runs Jest. If WebStorm recognizes it as a test, it might use the Test Runner UI. However, if it's treated as a generic script, it should show up in the plain Run tool window.

### 2. `simple-output`
A basic node script that prints two lines.

### 3. `large-output`
Prints 1000 lines of text. Use this to check for performance issues or scrolling bugs in the Run tool window.

### 4. `color-output`
Prints text with ANSI color codes. Use this to check if colors are correctly rendered in the Run tool window.

### 5. `error-output`
Prints to both stdout and stderr and exits with code 1. Check how errors and different streams are displayed.

## Expected Behavior
The output should be correctly displayed in the Run tool window, with proper color rendering, scrolling capability, and distinction between stdout/stderr if applicable.
