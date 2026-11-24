# What to say: Why Retrieval-Augmented Generation (RAG) Fails at Multi-hop Reasoning

4 min talk + 1 min Q&A · it's a **literature review**: the solution is only a plan.

**Slide 1 · 0:20**
- Ask: "Where was the director of *Inception* born?"
- Two steps: Inception → Nolan → London.
- "I'm Jason. My lit review: why RAG struggles with questions like this."

**Slide 2 · 0:40 · Problem**
- RAG = search once, then the AI answers.
- Hides two questions: Q1 "Who directed Inception?" and Q2 "Where was Nolan born?"
- Finds Q1 ✓, misses Q2 ✗, because "Nolan" isn't in the question.
- Outline: problem, three studies, gap, proposal.

**Slide 3 · 0:30 · Study 1: FiD**
- Reads each passage, then fuses them all.
- Found: more passages means better accuracy.
- Gap: can't fuse a passage that was never retrieved.

**Slide 4 · 0:35 · Study 2: IRCoT**
- Searches again after each reasoning step, so it finds Nolan's page.
- Found: up to +21 points retrieval.
- Gap: extra search + LLM call every step, so slow.

**Slide 5 · 0:40 · Study 3: GraphRAG**
- Builds a knowledge graph of the whole corpus first.
- Found: better on broad, corpus-wide questions.
- Gap: indexing cost grows with the corpus.
- Han et al.: no clear winner vs. RAG.

**Slide 6 · 0:25 · Gap**
- Cheap methods miss hop 2; methods that find it are slow or costly.
- Top-left corner is empty: that's the gap.

**Slide 7 · 0:40 · Proposal (plan only)**
- "This is a plan, not a result."
- Idea: pre-link chunks that share a name like "Nolan".
- RQ1 recall, RQ2 cost, RQ3 accuracy, on HotpotQA and 2Wiki.

**Slide 8 · 0:10 + Q&A**
- Takeaway: "Current methods trade hop-2 recall for cost; a cheap way is still missing."
- "Thank you. Any questions?"
- If asked:
  - Which entities? Names shared across chunks, not every word.
  - Why not a bigger k? More noise and cost, and hop 2 still ranks low.
  - Wrong bridge? RQ3 and the failure cases would check that.
