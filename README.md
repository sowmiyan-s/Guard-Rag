<div align="center">

<img src="./assets/logo.png" alt="GuardRAG Logo" width="76" />
<br/><br/>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/wordmark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/wordmark-light.png" />
  <img src="./assets/wordmark-light.png" alt="GuardRAG" height="34" />
</picture>

<p><strong>Chat with your private documents completely offline.</strong></p>

[![PyPI version](https://img.shields.io/pypi/v/guard-rag?color=00b91e&label=PyPI)](https://pypi.org/project/guard-rag/)
[![Python](https://img.shields.io/badge/Python-3.9%2B-00b91e)](https://www.python.org/)
[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-00b91e)](./LICENSE)
[![Tests](https://img.shields.io/badge/Tests-84%20Passing-00b91e)](./tests)

[Overview](#overview) · [Screenshots](#screenshots) · [Quickstart](#quickstart) · [CLI](#cli-usage) · [Privacy Tiers](#privacy-tiers) · [Python SDK](#python-sdk) · [License](#license)

</div>

---

## Overview

GuardRAG is a self-hosted document assistant that runs entirely on your own computer. Drop in PDFs, spreadsheets, slides, or codebases and ask questions in plain English—with zero cloud uploads, built-in privacy redaction, and source page citations.

### Key Capabilities

- **100% Offline:** File parsing, local indexing, search, and AI responses run on your machine using [Ollama](https://ollama.ai). No data leaves your device.
- **4-Tier Privacy & Redaction:** Automatically masks API keys, passwords, emails, phone numbers, credit cards, and personal names before text reaches the model.
- **Grounded Answers with Citations:** Every reply links directly to the matching source pages and blocks off-topic questions unrelated to your files.
- **9+ Supported Formats:** Works with `PDF`, `DOCX`, `DOC`, `XLSX`, `XLS`, `PPTX`, `HTML`, `HTM`, `TXT`, `MD`, `CSV`, `JSON`, `LOG`, and `PY` files or whole folders.
- **Office Wi-Fi Sharing:** Share a session link across your local network with read-only or interactive chat access while keeping uploads and host controls locked.
- **Offline Voice Summary:** Listen to spoken document summaries directly in your browser using built-in speech synthesis.

---

## Screenshots

### 1. Document Workspace & Local Indexing
Drop files or browse from disk, choose a protection level, and index everything locally in seconds.

![GuardRAG Document Workspace](./assets/screenshots/dashboard-workspace.png)

### 2. Grounded Chat & Source Citations
Stream answers grounded strictly in your uploaded documents, inspect exact page citations, or play an offline audio summary.

![GuardRAG Chat and Citations](./assets/screenshots/dashboard-chat.png)

### 3. Security & Privacy Controls
Switch between four protection levels (`Public`, `Internal`, `Confidential`, `Restricted`) or define custom redaction rules per session.

![GuardRAG Security and Privacy Controls](./assets/screenshots/dashboard-security.png)

### 4. Local Network Sharing & Access Control
Generate a local Wi-Fi link for teammates with per-link permissions (`Interactive` or `Read-Only`, history visibility, and locked privacy policy).

![GuardRAG LAN Sharing Modal](./assets/screenshots/dashboard-share.png)

---

## How It Works

```text
Your Files (PDF, XLSX, PPTX, DOCX, HTML, TXT, Code)
   │
   ▼
1. Local Extraction & Injection Check   ──► Strips hidden prompt-injection patterns
   │
   ▼
2. Privacy & PII Redaction              ──► Replaces keys, cards, emails, and names locally
   │
   ▼
3. Hybrid Search (FAISS + BM25)         ──► Combines meaning + exact keyword matching
   │
   ▼
4. Local Ollama Model + Citations       ──► Streams grounded answers with page sources
```

---

## Quickstart

### 1. Install GuardRAG

```bash
pip install guard-rag
```

### 2. Pull a local model with Ollama

Download [Ollama](https://ollama.ai), then pull any model you want to run:

```bash
ollama pull gemma3:1b
```

### 3. Launch the web workspace

```bash
guard-rag
```

Your browser opens automatically at `http://localhost:8000`.

### Air-Gapped Setup (Optional)

On a fresh machine with an empty cache, the default embedding engine (`FastEmbed`) downloads `BAAI/bge-small-en-v1.5` once on first run. To stay completely offline from day one, pre-pull both models while online:

```bash
ollama pull gemma3:1b
ollama pull nomic-embed-text
export GUARDRAG_EMBEDDING_PROVIDER=ollama
```

---

## CLI Usage

Use GuardRAG directly from the terminal without opening a browser:

```bash
# Launch the web interface
guard-rag

# Ask questions about a single file
guard-rag --pdf contract.pdf

# Index an entire folder recursively
guard-rag --pdf ./documents/

# Choose a specific Ollama model and privacy level
guard-rag --pdf report.pdf --model llama3.2 --sensitivity Confidential
```

### Common CLI Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--pdf PATH` | *(none)* | File or directory path to index. Launches the web UI if omitted. |
| `--model NAME` | `gemma3:1b` | Local Ollama model name (e.g., `qwen2.5:3b`, `llama3.2`, `mistral`). |
| `--sensitivity LEVEL` | `Internal` | Privacy level: `Public`, `Internal`, `Confidential`, or `Restricted`. |
| `--ollama-host URL` | `http://localhost:11434` | Ollama server endpoint URL. |
| `--chunk-size INT` | `1000` | Text chunk size for indexing. |
| `--chunk-overlap INT` | `200` | Character overlap between adjacent chunks. |
| `--no-guardrails` | `False` | Disable input/output guardrail filtering. |

See [docs/INSTALL.md](./docs/INSTALL.md) for the full installation and CLI guide.

---

## Privacy Tiers

Choose the right protection level per document or shared link:

| Tier | What It Protects |
| :--- | :--- |
| **Public** | Blocks prompt injection and jailbreak attempts. |
| **Internal** *(Default)* | Blocks API keys, passwords, tokens, and database URLs. |
| **Confidential** | Masks personal names, emails, phone numbers, SSNs, and Luhn-validated payment cards. |
| **Restricted** | Maximum lockdown for medical, legal, and financial records. |

---

## Local Network Sharing

1. Click **Share** inside any active workspace session.
2. Choose **Interactive** or **Read-Only** chat access, whether to show past history, and the privacy tier to enforce.
3. Send the generated `http://<your-local-ip>:8000/?share=...` link to teammates on the same Wi-Fi network.
4. Revoke any link in one click from the **Active Links** tab.

---

## Python SDK

```python
from guardrag import build_rag_chain
from guardrag.utils.ollama import is_ollama_running

if not is_ollama_running():
    raise RuntimeError("Start Ollama first: ollama serve")

db_id, chain = build_rag_chain(
    ["path/to/document.pdf"],
    model="gemma3:1b",
    redact_pii=True,
)

result = chain.invoke({
    "input": "What are the main findings?",
    "chat_history": [],
})
print(result["answer"])
```

---

## Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `OLLAMA_HOST` | `http://localhost:11434` | Ollama server URL |
| `GUARDRAG_DATA_DIR` | `~/.guardrag` | Directory for vector indices, SQLite DB, and policies |
| `GUARDRAG_EMBEDDING_PROVIDER` | `fastembed` | Embedding backend (`fastembed` or `ollama`) |
| `GUARDRAG_EMBEDDING_MODEL` | `nomic-embed-text` | Ollama embedding model name |
| `GUARDRAG_CACHE_CAPACITY` | `30` | Maximum cached chains in memory |
| `GUARDRAG_API_KEY` | *(unset)* | Optional bearer / `X-API-Key` secret for `/api/upload` |

---

## Docker

```bash
docker compose up --build
```

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for container and reverse-proxy configuration.

---

## Project Structure

```text
├── guardrag/
│   ├── api/            # FastAPI server, SQLite persistence, and web UI
│   ├── cli/            # Terminal launcher and interactive CLI
│   ├── rag/            # Document loaders, BM25 + FAISS hybrid retrieval
│   └── utils/          # Ollama management, PII redaction, and safety rules
├── tests/              # Automated unit and API tests (84 tests)
├── docs/               # Installation, architecture, FAQ, and API guides
├── assets/             # Logos, wordmarks, and UI screenshots
└── website/            # Project landing page and Remotion promo video
```

---

## Development

```bash
git clone https://github.com/sowmiyan-s/Guard-Rag.git
cd Guard-Rag
pip install -e .[dev]
pytest tests -q
```

---

## License

GuardRAG is licensed under the **MIT + No Capture License (`MITNC-1.1`)** (`LicenseRef-MITNC-1.1`, Source-Available License) from [the-shop/mitnc](https://github.com/the-shop/mitnc). See [LICENSE](./LICENSE) for the full terms.

Built by [Sowmiyan S](https://sowmiyan.me).
