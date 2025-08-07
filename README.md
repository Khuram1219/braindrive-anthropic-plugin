# BrainDrive Claude Plugin

A comprehensive plugin for managing Claude API keys and accessing Anthropic's Claude AI models within the BrainDrive platform.

## Overview

The BrainDrive Claude Plugin provides a secure and user-friendly interface for managing Claude API keys and accessing Anthropic's Claude AI models. This plugin integrates seamlessly with the BrainDrive platform, offering secure storage, validation, and management of API keys.

## Features

- **Secure API Key Management**: Encrypted storage and secure handling of Claude API keys
- **Key Validation**: Automatic validation of API key format and connectivity
- **User-Friendly Interface**: Clean, intuitive UI for managing API keys
- **Theme Support**: Full support for light and dark themes
- **Error Handling**: Comprehensive error handling and user feedback
- **Settings Integration**: Seamless integration with BrainDrive settings system

## Installation

### Prerequisites

- BrainDrive platform installed and running
- Access to Anthropic Console for API key generation
- Node.js and npm (for development)

### Installation Steps

1. **Clone or download the plugin** to your BrainDrive plugins directory
2. **Install dependencies**:
   ```bash
   cd plugins/BrainDriveClaude
   npm install
   ```
3. **Build the plugin**:
   ```bash
   npm run build
   ```
4. **Install the plugin** through the BrainDrive plugin manager

## Configuration

### API Key Setup

1. **Get your Claude API key** from [Anthropic Console](https://console.anthropic.com/)
2. **Install the plugin** through BrainDrive plugin manager
3. **Navigate to the Claude API Keys component**
4. **Enter your API key** (starts with `sk-ant-`)
5. **Save the configuration**

### Available Models

The plugin supports access to various Claude models:

- **Claude 3.5 Sonnet**: Most capable model for complex tasks
- **Claude 3.5 Haiku**: Fast and efficient for simple tasks
- **Claude 3 Opus**: Most powerful model for advanced reasoning
- **Claude 3.5 Sonnet 2024-10-22**: Latest version with improved capabilities

## Development

### Project Structure

```
BrainDriveClaude/
├── src/
│   ├── ComponentClaudeKeys.tsx    # Main component
│   ├── ComponentClaudeKeys.css    # Styles
│   ├── types.ts                   # TypeScript interfaces
│   ├── index.tsx                  # Module exports
│   └── bootstrap.tsx              # Entry point
├── lifecycle_manager.py           # Plugin lifecycle management
├── api_endpoints.py              # API endpoints
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

### Development Setup

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start development server**:

   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

### Key Files

- **ComponentClaudeKeys.tsx**: Main React component for API key management
- **lifecycle_manager.py**: Handles plugin installation, updates, and removal
- **api_endpoints.py**: FastAPI endpoints for plugin management
- **types.ts**: TypeScript interfaces and type definitions

## API Reference

### Component Props

```typescript
interface ComponentClaudeKeysProps {
	moduleId?: string;
	pluginId?: string;
	instanceId?: string;
	services: Services;
	title?: string;
	description?: string;
	config?: ClaudeConfig;
}
```

### Configuration Options

```typescript
interface ClaudeConfig {
	refreshInterval?: number;
	showAdvancedOptions?: boolean;
	enableKeyValidation?: boolean;
	customSetting?: string;
}
```

## Security Features

- **Encrypted Storage**: API keys are encrypted before storage
- **Masked Display**: Keys are masked when displayed to users
- **Format Validation**: Automatic validation of API key format
- **Secure Transmission**: All API calls use HTTPS
- **User Scoping**: Keys are scoped to individual users

## Error Handling

The plugin includes comprehensive error handling:

- **Network Errors**: Graceful handling of network connectivity issues
- **Validation Errors**: Clear feedback for invalid API keys
- **Permission Errors**: Proper handling of access control issues
- **Service Errors**: Fallback behavior for service unavailability

## Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:

- **Documentation**: Check the [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)
- **Issues**: Report bugs and feature requests on GitHub
- **Discussions**: Join community discussions for help and ideas

## Changelog

### Version 1.0.0

- Initial release
- Claude API key management
- Secure storage and validation
- Theme support
- Error handling and user feedback

## Acknowledgments

- **BrainDrive Team**: For the excellent platform and plugin architecture
- **Anthropic**: For providing the Claude API
- **React Community**: For the amazing React ecosystem
- **TypeScript Team**: For the excellent type system
