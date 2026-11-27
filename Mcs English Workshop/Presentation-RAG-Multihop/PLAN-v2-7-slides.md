# Modification plan: 12 slides → 7 slides (for review)

Due on Moodle **today, 22 Nov, 11:50 pm**. Total slot **5 min = 4 min talk + 1 min Q&A**, so the talk itself is cut to **4:00**.

## What the course asks for (from the 4 unit PDFs and the 8 Nov transcript)

| Rule | Source | Current deck |
|---|---|---|
| **Max 8 slides** | Unit 1 task sheet; Unit 4 last page; transcript 26:08 | ❌ 12 slides |
| 4 min strict, then 1 min Q&A | Unit 1; transcript | ❌ notes run ~4.5–5 min |
| Content: problem → 2–3 past studies with their **gaps** → aims / method | Unit 1 task sheet | ✅ all there, but spread over too many slides |
| **AEA**: one message sentence at the top, **visual evidence** below, not bullets | Unit 2 | ⚠️ titles are good; slides 2, 4 and 8 still use 01/02/03 lists |
| Visuals must "do their job"; teacher criticised "random pictures" and asked for **diagrams** | transcript ~1:02, 1:45 | ❌ 7 robot pictures are decoration, not evidence |
| Limit text to the key message; leave empty space | Unit 4 last page | ⚠️ each slide has a title **and** a repeated bottom line, plus labels and footers |
| Problem → Solution → Impact structure | Unit 3; transcript 2:02 | ⚠️ no impact step yet |
| Signpost the outline in 10–15 s (problem, solution, impact) | transcript 2:46 | ❌ no outline |
| Engaging opening (question, "imagine…") | Unit 2 | ⚠️ only in the notes |
| One **analogy** in 10–15 s (he praised your CPU = "solo doctor" analogy) | Unit 3; transcript 2:16 | ❌ none |
| **Slide numbers** on every slide | transcript 2:28 | ✅ already on |
| Short in-text citations like [3]; reference list at the end | transcript 2:48 | ✅ already like this |
| One **final takeaway** in the last 15 s; link back to the opening | Unit 2; transcript 2:58 | ⚠️ the recap slide has three lines |
| Explain every item you put on a slide, highlight what you talk about | transcript 1:45 | ⚠️ too many small labels to explain in 4 min |

## Proposed 7 slides (no separate references slide)

Same HKU frame (green header, gold page strip, slide numbers). The header tabs become the signpost: **Problem · Prior Work · Solution · Impact**.

| # | Assertion (title) | Evidence (visual, no bullets) | Time | From old |
|---|---|---|---|---|
| 1 | **Closing the Multi-hop Recall Gap in RAG with Lightweight Entity Bridging** | Title, name, ID. Hook question in big type: *"Where was the director of Inception born?"* The title robot is the **only** robot kept. | 0:20 | 1 |
| 2 | **Standard RAG retrieves once, so the second hop is never found** | **One diagram combining old slides 2–5.** The question goes into the retriever and only the hop-1 passage comes back (✓ *Inception* → Nolan). The hop-2 passage (Nolan → London) stays outside the top-k circle (✗). Small strip under it: Outline: Problem → Prior work → Solution → Impact. | 0:45 | 2, 3, 4, 5 |
| 3 | **Three past fixes each leave a gap** | Three mini diagrams side by side: **FiD [6]**, fuses passages but has an empty hop-2 slot. **IRCoT [7]**, a loop of retrieve → reason → retrieve, with a clock showing *slow*. **GraphRAG [8]**, a big graph, with a box showing *costly index*. One red "gap" tag under each. | 0:50 | 6, 7, 8 |
| 4 | **No current method gives hop-2 recall at low cost** | **New 2×2 chart** (the "gap" evidence). x-axis: cost (query + indexing), y-axis: hop-2 recall. Standard RAG and FiD sit bottom-left, IRCoT and GraphRAG top-right. The top-left corner is empty and circled in gold: **"the gap: this study"**. Han et al. [10] as one line: *no clear winner*. | 0:25 | 8 bottom line, essay gap sentence |
| 5 | **Entity bridges link chunks before any question is asked** | **New before/after diagram.** Index time: Chunk A (*Inception* … Nolan) gets a gold bridge to Chunk B (Nolan … London). Query time: retrieving A pulls B in, so both hops come back in **one** step. Analogy, said aloud (one small caption): *"like a library index card that says 'see also: Nolan'"*. | 0:40 | 9 |
| 6 | **Three research questions test recall, cost and accuracy** | **New method diagram**, read left to right: HotpotQA [3] + 2WikiMultiHopQA [4] → three systems (RAG · GraphRAG · **Bridging**) → three gauges labelled RQ1 recall, RQ2 cost, RQ3 accuracy. The RQ wording matches the essay exactly. | 0:35 | 10 |
| 7 | **One retrieval step can find two hops, if the chunks are bridged** | Final takeaway in large type. Back to the opening question with the answer drawn in: *Inception* → Nolan → **London** ✓. **Impact** in one line: more reliable multi-hop QA without GraphRAG's indexing cost. "Thank you · Questions?" A compact reference strip in small grey text across the bottom (e.g. *[1] Lewis 2020 · [3] Yang 2018 · [6] Izacard 2021 · [7] Trivedi 2023 · [8] Edge 2024 · [10] Han 2025*): this is the "reference list at the end" the teacher asked for, without a whole slide. | 0:25 | 11, 12 |

**Total ≈ 4:00 talk + 1:00 Q&A = 5:00.** The full IEEE list stays in the written review. The split is uneven on purpose, as the teacher suggested: slides 2 and 3 carry the problem and the gaps.

## Global changes

1. **Robots:** remove 6 of 7 and keep only the title one. Alternative: keep a second one on slide 7 (the waving robot), if you want a friendly ending.
2. **Remove the bottom "takeaway" line** on every slide. It repeats the title, and AEA wants one message per slide.
3. **No 01/02/03 lists.** Every list becomes a diagram, as described in the table.
4. **Citations stay short** ([6] in the corner of each diagram). **No references slide:** a one-line strip on slide 7 lists the sources in short form. The full IEEE list is in the essay.
5. **Title rule:** one sentence, at most about 12 words, written as a noun-phrase-style message (the "nominalise" task in Unit 2).
6. **Speaker notes rewritten for 4:00** (about 520 words), with the hook, the 10-second outline, the analogy and the final callback. Note: the logistics say **no notecards**, so the notes are for rehearsal only.
7. **Q&A prep:** I can add 4–5 likely questions with short answers to `REVISION-NOTES.md`. Examples: how do you pick which entities to bridge? Why not just increase k? What if the bridge is wrong?

## Files that change
- `preview.html` → rebuilt as 7 slides (old version kept as `preview-12-slides.html`)
- `RAG-Multihop-Presentation.pptx` / `.pdf` → rebuilt from the new preview, same build scripts
- `pptx-build/notes.json` → new 4-minute notes

## Your decisions
- **A.** Keep only the title robot, or also the waving robot on slide 7?
- **B.** The library index card analogy for slide 5: keep it, or use your own?

## Status (22 Nov): built
- `RAG-Multihop-Presentation.pptx` / `.pdf`: 7 slides, checked in PowerPoint's own render, notes ≈ 490 words (~3:45 spoken).
- Kept as backups: `preview-12-slides.html`, `RAG-Multihop-Presentation-12-slides.pptx/.pdf`, `pptx-build/notes-12-slides.json`.
- Decisions taken by default: only the title robot kept; the library-card analogy used on slide 5.
