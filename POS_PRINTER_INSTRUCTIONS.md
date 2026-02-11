# POS Printer - Hello World Setup

## ✅ What's Been Done

I've successfully set up POS printer functionality in your app! Here's what was added:

1. **Installed Library**: `react-native-thermal-receipt-printer` - supports ESC/POS thermal printers
2. **Created Component**: `components/pos-printer.tsx` - a full-featured POS printer interface
3. **Updated Home Screen**: Modified `app/(tabs)/index.tsx` to display the printer component
4. **Added Permissions**: Updated `app.json` with Bluetooth, USB, and Network permissions

## 📱 How to Use

### Running the App

```bash
# For iOS
npm run ios

# For Android
npm run android

# Start development server
npm start
```

### Using the POS Printer Interface

The app now has three connection methods:

#### 1. **Bluetooth Printer** (Most Common)

- Select "Bluetooth" tab
- Tap "Scan for Printers"
- Grant Bluetooth permissions when prompted
- Select your printer from the list
- Tap "🖨️ PRINT HELLO WORLD"

#### 2. **USB Printer** (Direct Connection)

- Connect printer via USB OTG cable
- Select "USB" tab
- Tap "Scan for Printers"
- Select your printer from the list
- Tap "🖨️ PRINT HELLO WORLD"

#### 3. **Network Printer** (WiFi/Ethernet)

- Select "Network" tab
- Edit the IP address in the code (default: 192.168.1.100)
- Tap the print button
- Or modify `printViaNetwork('YOUR_IP', 9100)` in the component

## 🖨️ What Gets Printed

When you press the print button, the receipt will show:

```
        HELLO WORLD

Printed from React Native
Date: 2/11/2026
Time: 10:30:45 AM

--------------------------------
```

## ⚙️ Customization

To change what gets printed, edit the `printData` variable in `components/pos-printer.tsx`:

```typescript
const printData = `
[C]<font size='big'>HELLO WORLD</font>
[L]
[L]Your custom text here
[L]Add more lines
[L]
`;
```

### ESC/POS Format Commands:

- `[C]` - Center align
- `[L]` - Left align
- `[R]` - Right align
- `<font size='big'>` - Large text
- `<b>` - Bold text
- `<u>` - Underline

## 🔧 Troubleshooting

### Android

1. **Location Permission**: Android requires location permission for Bluetooth scanning
2. **Enable Bluetooth**: Make sure Bluetooth is enabled in device settings
3. **Pair Device**: Some printers need to be paired in Settings first

### iOS

1. **Bluetooth Permission**: Grant permission when prompted
2. **MFi Certified**: iOS works best with MFi certified Bluetooth printers
3. **USB Not Supported**: iOS doesn't support USB printers directly

### Common Issues

- **"No Printers Found"**:
  - Ensure printer is powered on
  - Check printer is in discoverable/pairing mode
  - Try pairing manually in device Bluetooth settings first

- **"Failed to connect"**:
  - Printer may already be connected to another device
  - Restart the printer
  - Clear Bluetooth cache

- **"Failed to print"**:
  - Check printer has paper
  - Ensure printer supports ESC/POS commands
  - Try reconnecting

## 📋 Compatible Printers

This library works with ESC/POS compatible thermal printers, including:

- **Epson** TM series (TM-T20, TM-T82, TM-M30)
- **Star Micronics** TSP series
- **Bixolon** SPP series
- **Zebra** ZD series (with ESC/POS mode)
- Most generic 58mm/80mm thermal receipt printers

## 🚀 Next Steps

To build the app for production:

```bash
# Build for Android
npm run android -- --variant=release

# Build for iOS (requires Mac + Xcode)
npm run ios -- --configuration Release
```

For more advanced features, check the library documentation:

- [react-native-thermal-receipt-printer](https://github.com/yourorg/react-native-thermal-receipt-printer)

## 💡 Tips

1. **Network Printers**: Update the IP address in the `printViaNetwork` function to match your printer's IP
2. **Test Print**: Most POS printers have a test print button - use it to verify the printer works
3. **Receipt Design**: Customize the receipt layout by modifying the ESC/POS commands
4. **Error Handling**: All print operations include error alerts to help debug issues

---

**Your app is now ready to print "Hello World" through a POS machine!** 🎉
