# DesktopPet 🐾

开源免费的桌面宠物 AI 助手。

在电脑桌面右下角显示一只可爱的宠物，陪伴你工作与生活，给你提供情绪价值；内置 AI 聊天能力，支持接入多种大模型，并提供语音助手功能。

## ✨ 功能特性

- **桌面宠物**：透明无边框悬浮窗，常驻桌面右下角，可拖动
- **多角色**：猫武士、线刺狗两种角色，右键点击宠物即可切换
- **互动玩法**：点击喂食、双击打开聊天、宠物会随机走动和开心
- **AI 聊天**：内置聊天窗口，支持接入多家大模型厂商
- **多模型支持**：豆包、DeepSeek、Gemini、Kimi、ChatGPT、Llama、千问、元宝、MiniMax 及自定义接口
- **本地模型**：支持 LM Studio / Ollama 本地模型
- **语音助手**：基于 Web Speech API 的语音输入

## 🚀 快速开始

### 环境要求

- Node.js ≥ 18
- Windows / macOS / Linux

### 开发运行

```bash
npm install
npm start
```

### 构建 exe

```bash
npm run dist
```

构建产物输出到 `release/` 目录。

## 🔧 使用说明

1. 启动后，宠物会出现在桌面右下角。
2. **点击宠物**：喂食互动。
3. **双击宠物**：打开 AI 聊天窗口。
4. **右键宠物**：切换角色（猫武士 ↔ 线刺狗）。
5. 在聊天窗口点击左上角 **⚙️**，填写 API Key 并选择模型厂商，即可开始对话。

## 🧠 模型接入

| 厂商 | 说明 |
|------|------|
| DeepSeek | 默认，需在官网获取 API Key |
| 豆包 | 火山引擎方舟平台 |
| Gemini | Google AI Studio |
| Kimi | 月之暗面开放平台 |
| ChatGPT | OpenAI 平台 |
| Llama | Llama API |
| 千问 | 阿里云百炼（DashScope） |
| 元宝 | 腾讯 |
| MiniMax | MiniMax 开放平台 |
| 自定义 | 任意 OpenAI 兼容接口 |

> 💡 使用本地模型：在设置中开启「本地模型」，填入本地服务地址（如 Ollama 默认 `http://localhost:11434`）。

## 📄 许可证

MIT License
