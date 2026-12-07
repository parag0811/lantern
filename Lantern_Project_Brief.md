About me: intermediate full-stack dev (TS, Next.js, Node, Postgres, Prisma, Docker).
Beginner in AI engineering: I have only built one simple LLM wrapper before.
I'm learning from this playlist: https://www.youtube.com/watch?v=eynUbHweaQM
I watch each chapter the night before the build step needs it.
So: never assume I know AI terms (embedding, chunk, RAG, graph node, tool call).
Define each one in one line the first time it appears, and link the official doc.
I'm also rusty at writing code from scratch, so keep tasks small.

# 🏮 Lantern

> **Ask about any codebase. See the answer light up.**

**Project brief** · Parag Rangankar · Agentic AI in TypeScript · October 2026 · ⏱ 14 days

---

## The Problem

A new developer joins a team. The repo has hundreds of files and nobody has time to explain it. The answers exist, but they are spread across many files. So the new person spends two weeks lost, or keeps interrupting a senior.

---

## What Lantern Does

You ask a question in normal words. Lantern finds the right files, reads them, and explains the flow. Then it shows a map of the codebase where **only the files that matter are glowing**.

| Feature | What you get |
| --- | --- |
| 💬 **"How does login work?"** | A step-by-step answer, each step with a file and line, like `src/lib/auth.ts:118` |
| 🗺️ **The map** | Auth files glow, unrelated files fade out. Click a file to open it |
| 📘 **"How should I write code here?"** | Answers from the company onboarding docs, not from the internet |
| 🧩 **In Cursor** | The same three tools work inside the editor through MCP |

---

## How It Works

1. **Embed the question.** Your question becomes a vector and is matched against one-line summaries of every file.
2. **Find seeds.** The best 3 to 5 files come back as "seed" files.
3. **Expand.** Follow their imports one or two hops to find the helpers they depend on. That set is **capped at 25 files**.
4. **Answer.** Only those files go to the AI, which writes the answer with file and line citations.
5. **Highlight.** The same set of files is highlighted on the map. *One structure does two jobs.*

```mermaid
flowchart LR
    Q[Question] --> E[Embed]
    E --> S[3-5 seed files]
    S --> X[Follow imports<br/>1-2 hops, max 25]
    X --> A[AI answer<br/>with file:line citations]
    X --> M[Glowing map]
```

> ⚠️ **Important:** never draw the whole repo graph. A full graph is an unreadable mess. Draw only the answer's neighbourhood.

---

## Build Order

| # | Step | What to build |
| :-: | --- | --- |
| 1 | **Scan** | Walk a repo. Store each file's path, size and line count. |
| 2 | **Summarise** | One cheap AI call per file makes a two-line summary. Save it. |
| 3 | **Embed** | Turn each summary into a vector with pgvector. This is what gets searched. |
| 4 | **Link** | Use ts-morph to record who imports whom in a `code_links` table. |
| 5 | **Retrieve** | Embed the question, find the best seed files from the summaries. |
| 6 | **Expand** | Follow imports 1 to 2 hops from those seeds. Cap at 25 files. That is the context. |
| 7 | **Answer** | LangGraph sends only those files to a stronger model. Answer with file and line citations. |
| 8 | **Conventions** | Index the onboarding docs. A second path answers "how should I write this here". |
| 9 | **Map** | Draw only the retrieved subgraph. Glow the used files, fade the rest, click to open. |
| 10 | **MCP and deploy** | Expose `search_code`, `explain_flow`, `get_conventions`. Deploy, record a demo, score 10 real questions. |

---

## 🪤 Two Traps That Will Bite You

1. **Never embed raw code.** Code embeds badly and "how does auth work" matches nothing. Embed the file summary instead.
2. **Never render the whole repo graph.** It becomes spaghetti. Draw only what the answer used.

---

## What the Playlist Teaches, and Where It Is Used

| Playlist topic | Where it is used |
| --- | --- |
| **LLM calls** | Cheap call to summarise files, strong call to write the answer. |
| **Embeddings and vector DB** | pgvector in Postgres, with an HNSW index. |
| **RAG** | The whole engine: find the right files first, then answer. |
| **LangChain** | Loaders and splitters for the docs, the embedder, the retriever. |
| **LangGraph** | The pipeline plus real decisions: code or conventions, and are these files good enough. |
| **Tools and function calling** | The import walk and the MCP tools are tools the model can call. |
| **Structured output** | The file summary must come back as fixed JSON. This is why it works reliably. |
| **MCP** | Three tools, tested inside Cursor. |
| **Streaming** | The answer streams into the page with the Vercel AI SDK. |
| **Deployment and tracing** | Vercel plus a free Postgres. Add Langfuse on the first real run. |

**Skip on purpose:** multi-agent crews and fine-tuning. Both cost days and add nothing at this size.

---

## 📺 Watch the Playlist Alongside, Don't Finish It First

Watching while building is the right way. **One rule: watch each chapter the night before you need it.**

| Watch this... | ...before this step |
| --- | --- |
| RAG | Step 3 (Embed) |
| LangGraph | Step 7 (Answer) |
| MCP | Step 10 (MCP and deploy) |

A 12-hour course finished first is two weeks gone and no code written.

---

## Resume Line

> **Lantern** — a codebase onboarding assistant (Next.js, LangGraph, LangChain, Postgres + pgvector, ts-morph, MCP) that answers questions about an unfamiliar repo by finding seed files through embedded file summaries, expanding along the import graph, and citing file and line for every claim, then highlighting exactly those files on an interactive dependency map.

**Add one measured number on the last day:**

> `__` out of 10 real questions answered correctly with a valid citation, in under `__` seconds.

Fill it with what you actually get, even if it is 6 out of 10.

---

### 💡 One line to remember

**The answer is the product. The glowing map is what makes people remember it.**
