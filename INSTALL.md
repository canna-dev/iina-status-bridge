# Installation Guide

This guide provides detailed installation instructions for IINA Status Bridge.

## Prerequisites

- **IINA**: Version 1.3.0 or higher
- **macOS**: 10.15 (Catalina) or later
- **Permissions**: IINA needs file system access (automatically granted)

## Installation Methods

### Method 1: Direct Installation (Recommended)

1. **Download the plugin**
   - Download `iina-status-bridge.iinaplugin` from the releases page
   - Or clone this repository

2. **Install via double-click**
   - Double-click the `iina-status-bridge.iinaplugin` folder
   - IINA will automatically detect and install the plugin

3. **Restart IINA**
   - Close IINA completely
   - Reopen IINA to activate the plugin

### Method 2: Manual Installation

1. **Locate IINA's plugin directory**
   ```bash
   ~/Library/Application Support/com.colliderli.iina/plugins/
   ```

2. **Copy the plugin**
   ```bash
   cp -r iina-status-bridge.iinaplugin ~/Library/Application\ Support/com.colliderli.iina/plugins/
   ```

3. **Restart IINA**

### Method 3: Via IINA Preferences

1. Open IINA → Preferences → Extensions
2. Click "Install Plugin"
3. Select the `iina-status-bridge.iinaplugin` folder
4. Restart IINA

## Verification

1. **Check installation**
   - Open IINA → Preferences → Extensions
   - Verify "IINA Status Bridge" is listed and enabled

2. **Test functionality**
   - Play any media file
   - Check if `~/status.json` is created
   - Optional: Open Developer Console (Help → Developer → Console) to see logs

3. **Verify status output**
   ```bash
   cat ~/status.json
   ```
   Should show something like:
   ```json
   {
     "filename": "video.mp4",
     "time": 30,
     "length": 300,
     "volume": 100,
     "state": "playing"
   }
   ```

## Configuration

After installation, configure the plugin:

1. Open IINA → Preferences → Extensions → IINA Status Bridge
2. Adjust settings:
   - **Polling Interval**: Update frequency (1000ms recommended)
   - **Show Finder on Start**: Automatically show export folder
   - **Output Path**: Choose between persistent (@data) or temporary (@tmp)
   - **Include Idle State**: Report when no media is loaded

## Troubleshooting

### Plugin Not Appearing
- Ensure IINA version is 1.3.0+
- Check file permissions on the plugin directory
- Restart IINA completely

### Status Files Not Created
- Check IINA console logs for errors
- Verify file system permissions
- Try different output path settings

### Permission Issues
- Grant IINA file system access in System Preferences → Security & Privacy
- Restart IINA after granting permissions

## Uninstallation

To remove the plugin:

1. **Via IINA Preferences**
   - Open IINA → Preferences → Extensions
   - Find "IINA Status Bridge" and click Remove

2. **Manual removal**
   ```bash
   rm -rf ~/Library/Application\ Support/com.colliderli.iina/plugins/iina-status-bridge.iinaplugin
   ```

3. **Clean up status files** (optional)
   ```bash
   rm ~/status.json
   rm ~/Desktop/status.json  # if desktop backup was enabled
   ```

## Next Steps

- [Set up Discord Rich Presence](README.md#discord-rich-presence-setup)
- [Configure manual controls](README.md#manual-controls)
- [Explore advanced features](README.md#technical-details)