# Release Notes - IINA Status Bridge v2.0.0

## 🎉 Major Release: Native IINA Plugin

This release represents a complete rewrite of IINA Status Bridge as a native IINA plugin, providing unprecedented reliability and seamless integration.

## ✨ What's New

### 🔄 Native Plugin Architecture
- Built using the official IINA Plugin API v1.4.1
- No external dependencies or server requirements
- Automatic startup with IINA

### ⚙️ User Preferences Interface
- Configurable polling interval (500-10000ms)
- Multiple output location options
- Finder integration for easy file location
- Idle state reporting controls

### 📁 Enhanced Reliability
- Multiple export locations for maximum compatibility
- Atomic file operations prevent corruption
- Professional error handling with graceful fallbacks
- Health monitoring and auto-recovery

### 🎮 Discord Rich Presence Ready
- Full VLCord compatibility out of the box
- VLC-compatible JSON format
- Real-time status updates
- Rich metadata extraction

## 📥 Installation

1. Download `iina-status-bridge.iinaplugin`
2. Double-click to install in IINA
3. Restart IINA
4. Start watching - status files are created automatically!

## 🔧 Configuration

Access preferences via: **IINA → Preferences → Extensions → IINA Status Bridge**

## 🎯 For Discord Rich Presence

1. Install [VLCord](https://github.com/Pigpog/VLCord)
2. Point it to `~/status.json`
3. Enjoy automatic Discord status updates!

## 📊 Status File Locations

- **Primary**: `~/status.json` (home directory)
- **Plugin Data**: `@data/status.json` (persistent)
- **Plugin Temp**: `@tmp/status.json` (temporary)

## 🛠️ Technical Details

- **API Version**: IINA Plugin API v1.4.1
- **Permissions**: file-system, show-osd
- **Language**: JavaScript (ES6+)
- **Dependencies**: None

## 🔄 Migration from v1.x

No migration needed - this is a fresh installation. Simply remove any old installations and install this plugin.

## 🐛 Known Issues

None currently known. Please report issues on GitHub.

## 🙏 Credits

- IINA Team for the excellent plugin API
- VLC Project for the JSON format inspiration
- Community contributors and testers

---

**Full Changelog**: [CHANGELOG.md](CHANGELOG.md)  
**Installation Guide**: [INSTALL.md](INSTALL.md)  
**Contributing**: [CONTRIBUTING.md](CONTRIBUTING.md)