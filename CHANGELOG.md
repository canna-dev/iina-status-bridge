# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2025-10-31

### Added
- Native IINA plugin implementation using official Plugin API
- User preferences interface for customizable settings
- Multiple export locations for enhanced reliability (@data, @tmp, home directory)
- VLC-compatible JSON format for Discord Rich Presence
- Real-time event-driven updates (file-loaded, pause-changed)
- Professional error handling and atomic file operations
- Configurable polling intervals (500-10000ms)
- Optional Finder integration to show export locations
- Idle state detection and reporting
- Manual control functions via developer console

### Changed
- Complete architecture rewrite from HTTP server to native plugin
- Improved reliability with multiple fallback export locations
- Enhanced metadata extraction and formatting
- Better integration with IINA's native APIs

### Technical Details
- Plugin API Version: IINA Plugin API v1.4.1
- Required Permissions: file-system, show-osd
- Supported Events: iina.file-loaded, mpv.pause.changed
- Dependencies: None (uses built-in IINA APIs only)

### Migration from v1.x
- No migration needed - fresh installation required
- Configuration is now handled through IINA's preferences UI
- Status files are automatically created in standard locations