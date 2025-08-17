# 🤖 Cursor CLI Agent

A powerful AI-powered command-line assistant that combines OpenAI's GPT with practical tools to help you with weather information, GitHub user lookups, and system command execution.

## ✨ Features

- **🌤️ Weather Information**: Get real-time weather data for any city
- **👤 GitHub User Lookup**: Fetch detailed public information about GitHub users
- **⚡ Command Execution**: Execute system commands safely through the AI agent
- **🧠 Chain of Thought**: Uses structured thinking process (START → THINK → TOOL → OBSERVE → OUTPUT)
- **🔄 Interactive Loop**: Continuous conversation flow with the AI assistant

## 🛠️ Available Tools

| Tool | Description | Usage |
|------|-------------|-------|
| `getWeatherDetailsByCity` | Returns current weather data for a specified city | `getWeatherDetailsByCity("London")` |
| `getGithubUserInfoByUsername` | Fetches public GitHub user information | `getGithubUserInfoByUsername("octocat")` |
| `executeCommand` | Executes Linux/Unix commands on your system | `executeCommand("ls -la")` |

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd cursor-CLI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Run the agent**
   ```bash
   node agent.js
   ```

## 💡 How It Works

The agent follows a structured thinking process:

1. **🔥 START**: Acknowledges and understands your request
2. **🧠 THINK**: Breaks down the problem and plans the approach
3. **🛠️ TOOL**: Calls appropriate tools when needed
4. **👁️ OBSERVE**: Processes tool responses
5. **🤖 OUTPUT**: Provides the final answer

### Example Interaction

```
User: "What's the weather like in Tokyo?"

🔥 The user wants to know the current weather in Tokyo
	🧠 I need to use the weather tool to get this information
	🧠 I'll call getWeatherDetailsByCity with "Tokyo" as the parameter
🛠️: getWeatherDetailsByCity(Tokyo) = The current weather of Tokyo is Clear 18°C
	🧠 Great! I got the weather information for Tokyo
🤖 The weather in Tokyo is currently clear with a temperature of 18°C. Perfect weather for outdoor activities! ☀️
```

## 📋 Example Use Cases

- **Weather Planning**: "What's the weather in Paris? Should I bring an umbrella?"
- **Developer Research**: "Tell me about the GitHub user 'torvalds'"
- **System Administration**: "Check the disk usage of my current directory"
- **Git Operations**: "Read the git changes and push them with a good commit message"

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key for GPT access | ✅ Yes |

### Model Configuration

The agent currently uses `gpt-4.1-mini` model. You can modify this in the `agent.js` file:

```javascript
const response = await client.chat.completions.create({
  model: "gpt-4.1-mini", // Change this to your preferred model
  messages: messages,
});
```

## 🏗️ Project Structure

```
cursor-CLI/
├── agent.js           # Main application file
├── package.json       # Node.js dependencies and scripts
├── .env.example       # Environment variables template
├── .env              # Your environment variables (create this)
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🔒 Security Notes

- Never commit your `.env` file with real API keys
- The `executeCommand` tool can run system commands - use with caution
- Always validate and sanitize inputs when extending functionality

## 🐛 Troubleshooting

### Common Issues

**"Error: OpenAI API key not found"**
- Make sure you've created a `.env` file with your `OPENAI_API_KEY`

**"JSON parsing error"**
- The AI model might return malformed JSON. Try running the command again

**"Tool not found"**
- Ensure the tool name matches exactly with the available tools in `TOOL_MAP`

## 🚧 Future Enhancements

- [ ] Add more utility tools (file operations, network tools)
- [ ] Implement conversation history persistence
- [ ] Add configuration file support
- [ ] Create a web interface
- [ ] Add unit tests and CI/CD pipeline

---

**Made with ❤️ using OpenAI GPT and Node.js**