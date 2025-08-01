# Days Until Calculator - Browser Extension

A clean, modern browser extension that calculates the number of days between two dates with an optional feature to exclude weekends from the calculation.

## Features

- ✅ **Two Date Fields**: Select any start and end dates using built-in date pickers
- ✅ **Weekend Exclusion**: Optional checkbox to exclude weekends (Saturday & Sunday) from calculations
- ✅ **Real-time Updates**: Results update instantly as you change dates or toggle options
- ✅ **Accessible Design**: Full keyboard navigation and screen reader support
- ✅ **Modern UI**: Beautiful, responsive interface with smooth animations
- ✅ **Keyboard Shortcuts**: 
  - `Ctrl/Cmd + R`: Reset to today/tomorrow
  - `Ctrl/Cmd + W`: Toggle weekend exclusion
- ✅ **Input Validation**: Handles invalid dates and edge cases gracefully

## Installation

### Chrome/Edge/Brave

1. **Download**: Clone or download this repository to your computer
2. **Open Extensions**: Go to `chrome://extensions/` (or `edge://extensions/` for Edge)
3. **Enable Developer Mode**: Toggle the "Developer mode" switch in the top-right corner
4. **Load Extension**: Click "Load unpacked" and select the folder containing the extension files
5. **Pin Extension**: Click the extension icon in your toolbar to pin it for easy access

### Firefox

1. **Download**: Clone or download this repository to your computer
2. **Open Add-ons**: Go to `about:debugging` in Firefox
3. **This Firefox**: Click "This Firefox" in the sidebar
4. **Load Temporary Add-on**: Click "Load Temporary Add-on..." and select the `manifest.json` file

## Usage

1. **Click the Extension Icon**: Open the Days Until Calculator from your browser toolbar
2. **Select Dates**: 
   - Use the "From Date" field to set your start date
   - Use the "To Date" field to set your end date
3. **Weekend Exclusion** (Optional): Check "Exclude Weekends" to count only weekdays
4. **View Results**: The result will display instantly and update as you make changes

## Examples

### Basic Date Calculation
- **From**: January 1, 2024
- **To**: January 15, 2024
- **Result**: 14 days

### Excluding Weekends
- **From**: January 1, 2024 (Monday)
- **To**: January 15, 2024 (Monday)
- **Exclude Weekends**: ✅ Checked
- **Result**: 11 weekdays

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **No Permissions Required**: This extension doesn't access any external resources
- **Offline Functionality**: Works completely offline
- **Cross-Browser Compatible**: Works in Chrome, Edge, Brave, and Firefox

## Files Structure

```
daysUntil/
├── manifest.json    # Extension configuration
├── popup.html       # Main interface
├── popup.css        # Styling
├── popup.js         # Date calculation logic
├── icon.svg         # Extension icon
└── README.md        # This file
```

## Development

This extension is built with vanilla HTML, CSS, and JavaScript - no frameworks required. To modify:

1. Edit the source files
2. Reload the extension in your browser's extension manager
3. Test your changes

## Browser Support

- ✅ Chrome 88+
- ✅ Edge 88+
- ✅ Firefox 109+
- ✅ Brave
- ✅ Safari 14+ (with minor modifications)

## License

This project is open source. Feel free to modify and distribute as needed. 