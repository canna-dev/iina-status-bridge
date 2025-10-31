# Contributing to IINA Status Bridge

Thank you for your interest in contributing to IINA Status Bridge! We welcome contributions from the community.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/canna-dev/iina-status-bridge/issues)
2. If not, create a new issue with:
   - Clear description of the bug
   - Steps to reproduce
   - Expected vs actual behavior
   - IINA version and macOS version
   - Plugin console logs (from IINA → Help → Developer → Console)

### Feature Requests

1. Check if the feature has already been requested
2. Create a new issue with:
   - Clear description of the feature
   - Use case and benefits
   - Possible implementation approach

### Code Contributions

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly with IINA
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Development Setup

1. Clone your fork
2. The plugin structure is:
   ```
   iina-status-bridge.iinaplugin/
   ├── Info.json          # Plugin metadata
   ├── main.js            # Core logic
   └── preferences.html   # Settings UI
   ```
3. Test by installing the plugin in IINA
4. Use IINA's Developer Console for debugging

## Code Style

- Use clear, descriptive variable names
- Add comments for complex logic
- Follow existing code patterns
- Keep functions focused and small

## Testing

- Test with various media files
- Verify preferences work correctly
- Check Discord Rich Presence integration
- Test error conditions and edge cases

## Questions?

Feel free to open a discussion or issue if you have questions about contributing!