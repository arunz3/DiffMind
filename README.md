# 🧠 DiffMind v4.0 Elite

**The Future of Local AI-Native Software Engineering.**

DiffMind is an elite, privacy-first engineering platform that lives in your terminal. It leverages a Multi-Agent Orchestration pipeline and AST-aware hybrid intelligence to provide the most advanced local code reviews, architectural explanations, and intelligent autofixes available.

<img width="1238" height="132" alt="{BD8B56E9-37FE-453E-AC05-3E9CE8526D0F}" src="https://github.com/user-attachments/assets/089669d9-2d32-44e5-8d6b-13e0364a50d9" />


---

## 💎 Elite Features

- **🛡️ Multi-Agent Orchestration**: Specialized agents (`Shield`, `Velocity`, `Structure`) collaborate to review your code.
- **🔍 AST-Aware Intelligence**: Uses the TypeScript Compiler API for 100% precise dead code and unsafe type detection.
- **🏗️ Architectural Analysis**: Deep file-level explanations of design patterns, complexity, and risks via `diffmind explain`.
- **🛠️ Intelligent Autofix**: Automated patch generation with confidence scoring and automatic `.bak` backups.
- **📊 Elite Dashboard**: A high-fidelity, interactive TUI for real-time project health metrics.
- **🔐 100% Local & Private**: No cloud, no tracking, no telemetry. Runs entirely on your machine via Ollama.

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js**: v18 or higher.
- **Ollama**: Installed and running (`ollama serve`).
- **Model**: `qwen2.5-coder:3b` (Recommended) or `deepseek-coder`.
  ```bash
  ollama pull qwen2.5-coder:3b
  ```

### 2. Installation
Install DiffMind globally to use it in any project:
```bash
git clone https://github.com/arunz3/DiffMind.git
cd DiffMind
npm install
npm run build
npm install -g .
```

### 3. Initialize your Project
Go to any Git repository and run:
```bash
diffmind doctor          # Verify environment health
diffmind install-hooks   # Setup automated pre-commit reviews
```

---

## 🛠️ Usage & Commands

| Command | Description |
| :--- | :--- |
| `diffmind dashboard` | Launch the Elite Engineering Dashboard |
| `diffmind review --staged` | Multi-agent review of staged changes |
| `diffmind explain <file>` | Analyze architecture and risks of a file |
| `diffmind fix <file> <issue>` | Generate and apply an intelligent patch |
| `diffmind summary --staged` | Generate PR description and changelog |
| `diffmind models` | List locally installed AI models |

### Review Modes
- `--security`: Deep scan for vulnerabilities.
- `--performance`: Focus on efficiency and bottlenecks.
- `--architecture`: Evaluate structural integrity.
- `--mentor`: Educational review for architectural growth.

---

## ⚙️ Configuration

Create a `.env` file in your project or home directory to override defaults:
```env
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen2.5-coder:3b
```

---

## 🛡️ Privacy Policy
DiffMind is built on the philosophy of **Absolute Privacy**.
- **No data** ever leaves your machine.
- **No telemetry** or tracking is implemented.
- **Local Review Memory** is stored in `.diffmind/` within your project folder only.

---

## 📜 License
MIT © [Arun R](https://github.com/arunz3)
