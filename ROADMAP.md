## Setup (done)
- [x] Node, pnpm, Docker Desktop, Git installed on the Mac
- [x] Postgres with pgvector running in Docker (`pgvector/pgvector:pg17`)
- [x] `AGENTS.md` and the brief in the project
- [x] Next.js app created (per the Day 0 note in `ROADMAP.md`)
- [x] `pnpm install` run
- [ ] GitHub repo created and pushed (you said there was none, so tick it once pushed)

## Phase 0: Foundation (Days 1 to 2)
**Learn:** Zod env validation, `AppError` classes, pino logging and request IDs, Prisma client singleton, middleware (`proxy.ts` in new Next.js versions), security headers, Better Auth sessions and rate limiting, role vs ownership (404 not 403), TanStack Query basics, Redux Toolkit basics, Vitest.
- [ ] Set up Prisma and connect to Postgres
- [ ] Validate env vars at startup
- [ ] Add the logger, request ID and standard error shape
- [ ] Add Better Auth (signup, login, logout)
- [ ] Build login and signup pages, plus providers
- [ ] Add the protected-route checks (401, 403, 404, 400)
- [ ] Write tests for those checks

## Scan (Day 3)
**Learn:** filesystem walking and ignore rules, path traversal, status fields for long jobs, idempotency (rescanning without duplicates, using a content hash), polling with `refetchInterval`.
- [ ] Add a repo and scan its files (only inside an allowed folder)
- [ ] Store each file's path, size, lines and text
- [ ] Show the repo list with status (TanStack Query polling)

## Summarise and Embed (Days 4 to 5)
**Learn:** LLM calls, prompt basics, structured output (Zod, retry once), tokens and cost, embeddings, pgvector and HNSW, similarity search, RAG, **LangChain** (embedder and retriever).
- [ ] Summarise each file (JSON, validated with Zod)
- [ ] Choose the embedding model, then embed the summaries
- [ ] Search with pgvector for the best 3 to 5 files

## Link and Expand (Day 6)
**Learn:** ts-morph and syntax trees, imports and hops, graph walking with cycles, the 25-file cap.
- [ ] Read imports with ts-morph
- [ ] Expand along imports (max 25 files)

## Answer, Streaming and Map (Day 7)
**Learn:** **Vercel AI SDK** (streaming text to the page, and its React hooks), LangGraph (nodes, state, edges), tool calling, citations (line numbers added to the text, then every cited line checked in code), React Flow, a small Redux slice, deployment on Vercel and Neon.
- [ ] Answer a question with file and line citations
- [ ] Stream the answer into the page (Vercel AI SDK)
- [ ] Draw the map with only those files glowing
- [ ] One small Redux slice (selected file)
- [ ] Deploy

## Wrap-up (Day 8 and after)
**Learn:** evaluating an AI system, **tracing with Langfuse**, writing a README others can run.
- [ ] Add Langfuse tracing
- [ ] Score 10 real questions
- [ ] Write the README

## Bonus
**Learn:** chunking and document loaders (LangChain), MCP.
- [ ] Conventions docs path
- [ ] MCP tools tested in Cursor
