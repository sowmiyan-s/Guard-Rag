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
[![License: MIT](https://img.shields.io/badge/License-MIT-00b91e)](./LICENSE)
[![Tests](https://img.shields.io/badge/Tests-84%20Passing-00b91e)](./tests)

[Quickstart](#quickstart) · [Features](#features) · [CLI](#cli-usage) · [Privacy Tiers](#privacy-tiers) · [Python SDK](#python-sdk) · [Install Guide](./docs/INSTALL.md)

</div>

---

## Overview

GuardRAG is an open-source document assistant that runs entirely on your own computer. Drop in PDFs, spreadsheets, slides, or codebases and ask questions in plain English—with zero cloud uploads, built-in privacy redaction, and source page citations.

## Features

- **100% Offline:** Parsing, indexing, search, and AI replies run locally using [Ollama](https://ollama.ai). Nothing is sent to external APIs.
- **Privacy & Redaction:** Four protection levels automatically mask API keys, passwords, emails, phone numbers, credit cards, and personal names before the model sees them.
- **Grounded Answers:** Every reply includes clickable page citations from your files and blocks off-topic questions.
- **Multi-Format Support:** Works with `PDF`, `DOCX`, `DOC`, `XLSX`, `XLS`, `PPTX`, `HTML`, `TXT`, `MD`, `CSV`, `JSON`, `LOG`, and `PY` files or whole folders.
- **Local Network Sharing:** Share a session link over your office Wi-Fi with read-only or interactive chat access while keeping uploads and host settings locked.
- **Offline Voice Summary:** Listen to spoken summaries directly in your browser using built-in speech synthesis.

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

On a fresh machine, the default embedding engine (`FastEmbed`) downloads `BAAI/bge-small-en-v1.5` once on first run. To stay completely offline from day one, pre-pull both models while online:

```bash
ollama pull gemma3:1b
ollama pull nomic-embed-text
export GUARDRAG_EMBEDDING_PROVIDER=ollama
```

---

## CLI Usage

Use GuardRAG directly from the terminal without opening the browser:

```bash
# Launch the web interface
guard-rag

# Ask questions about a single file
guard-rag --pdf contract.pdf

# Index an entire folder
guard-rag --pdf ./documents/

# Choose a specific Ollama model and privacy level
guard-rag --pdf report.pdf --model llama3.2 --sensitivity Confidential
```

See [docs/INSTALL.md](./docs/INSTALL.md) for all CLI flags.

---

## Privacy Tiers

Choose the level of protection per document or shared session:

| Tier | What It Protects |
| :--- | :--- |
| **Public** | Blocks prompt injection and jailbreak attempts. |
| **Internal** *(Default)* | Blocks API keys, passwords, tokens, and database URLs. |
| **Confidential** | Masks personal names, emails, phone numbers, SSNs, and payment cards. |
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

## Development

```bash
git clone https://github.com/sowmiyan-s/Guard-Rag.git
cd Guard-Rag
pip install -e .[dev]
pytest tests -q
```

---

## License

MIT License — see [LICENSE](./LICENSE). Built by [Sowmiyan S](https://sowmiyan.me).
