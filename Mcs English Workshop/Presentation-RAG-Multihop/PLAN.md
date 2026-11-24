# Slide plan: Why RAG Fails at Multi-hop Reasoning

Source: `Group_A_Jason.docx` (Su Chuanzhou / Jason, 3036837980)
Format: 16:9, 10 slides, no animation, about 6 to 8 minutes of talking.

## Style copied from the COMP7607 lecture slides

| Element | What the lectures do | What we use |
|---|---|---|
| Header bar | Dark HKU green, logo on the left, section tabs on the right, the active tab filled gold | Same. Tabs: **Intro · Problem · Prior Work · Proposal · Review** |
| Title | One full sentence that states the point, bold, green, left aligned, thin rule under it | Same. Every title is a claim, not a topic |
| Body | Lots of white space, one idea per slide, small gold UPPERCASE labels, numbered `01 02 03` lists | Same |
| Boxes | Dark green filled boxes for "the system", pale green for "the data" | Same |
| Bottom line | One bold green sentence at the bottom that sums the slide up | Same |
| Footer | Small grey source note bottom left, page number in a gold strip bottom right | Same, with the reference numbers [1] to [4] |
| Colours | Green `#0F4337`, gold `#B5913F`, pale green `#E8F0EC`, grey `#6B6B6B` | Same |
| Font | Arial / Helvetica | Arial |

## Slides

### 1. Title
- **Why RAG Fails at Multi-hop Reasoning**
- Subtitle: *One retrieval step, two hops of evidence*
- COMP7607 · Group A · Jason (Su Chuanzhou) · 3036837980
- Top band: HKU logo + campus photo (taken from the lecture deck). Right side: a small two-hop diagram instead of the robot cartoon.

### 2. Intro: "RAG answers from evidence, not from memory."
- Pipeline: Question → Retriever (top-k chunks) → Generator → Answer + sources
- Two gains: factual consistency, provenance [1]. Dense retrieval is now the standard design [2].
- Bottom line: *On single-hop questions, one retrieve-then-generate step works.*

### 3. Intro: "Some questions need two hops."
- Left card, SINGLE-HOP: "Where was Christopher Nolan born?" → one paragraph has the answer.
- Right card, MULTI-HOP: "Where was the director of *Inception* born?"
  - Hop 1: *Inception* → directed by Christopher Nolan
  - Hop 2: Christopher Nolan → born in London
- Benchmarks: HotpotQA [3], 2WikiMultiHopQA [4]
- Bottom line: *The evidence is spread across documents.*

### 4. Problem: "Standard RAG makes two silent assumptions."
- 01 All evidence sits close to the query in embedding space.
- 02 All evidence fits in a few top-k chunks.
- Divider, then: multi-hop breaks both. Facts are cut apart by fixed-size chunks, and the bridge entity is not in the question.

### 5. Problem: "The second hop is never retrieved."
- Diagram: the query vector, a dashed circle for top-k.
  - Inside: "*Inception* (2010) … directed by Christopher Nolan" ✓
  - Far outside: "Nolan was born in Westminster, London" ✗
- Label: the query does not contain "Nolan" yet, so it cannot find Nolan's page.
- Bottom line: *This is a recall gap, not a reasoning gap.* (Lewis et al. [1])

### 6. Prior Work: "Better fusion cannot fix missing evidence."
- Fusion-in-Decoder [5]: encode each passage on its own, fuse them in the decoder.
- Diagram: passages 1 to 3 → encoder → decoder; slot for "hop-2 passage" drawn empty and greyed.
- Bottom line: *FiD fuses only what hop 1 already recalled.*

### 7. Prior Work: "GraphRAG links the entities, but at a price."
- What it does [6]: builds a knowledge graph + community summaries at index time.
- Three costs, numbered:
  - 01 **Indexing cost** grows with the corpus.
  - 02 **LLM extraction errors** become wrong edges.
  - 03 **Summaries blur exact facts** that short chains need.

### 8. Proposal: "A middle path: bridge only what will be needed."
- A spectrum bar, left to right:
  - Chunk RAG: cheap, no links
  - **Ours: lightweight entity bridges** (gold, highlighted)
  - GraphRAG: fully linked, expensive
- Under it: pre-connect only the cross-chunk entities likely to be needed at inference.

### 9. Proposal: "How we will test it."
- DATA: HotpotQA [3], 2WikiMultiHopQA [4]
- MEASURE: second-hop recall, answer accuracy (EM / F1), indexing + query cost
- COMPARE: standard RAG, GraphRAG
- Bottom line: *Goal: better second-hop recall at close to standard RAG cost.*

### 10. Review: "One retrieval step cannot find what the question does not name."
- Three-line recap (problem, why prior work falls short, our idea)
- References [1] to [4] in small text underneath

## Open questions for you
1. How long is your talk tomorrow? (I assumed 6 to 8 minutes, 10 slides.)
2. Keep the Nolan / *Inception* example, or use one from HotpotQA itself?
3. Is EM / F1 on slide 9 OK? Your doc only names second-hop recall and cost.
