# Revision notes: Group A literature review (Jason)

## Round 2: changes copied from the A-grade exemplar
| Exemplar feature (teacher's comment on it) | What I changed in your essay |
|---|---|
| "Informative title with key technical keywords showing benefit and scope" | Title is now **"Closing the Multi-hop Recall Gap in Retrieval-Augmented Generation (RAG) with Lightweight Entity Bridging"**: it names the problem, the benefit and your method |
| "Good summary of the technical gap before introduction of the project" | New sentence before the aim: "These studies suggest a need for retrieval that recovers second-hop evidence without the query-time cost of iterative retrieval or the indexing cost of a full graph." |
| "Clear research objective, scope and methods noted" | New last paragraph: scope (English, Wikipedia-based multi-hop QA, excluding domain corpora) and methods (1) build bridges, (2) compare recall, accuracy and cost with RAG and GraphRAG, (3) analyze failure cases |
| "Appropriate distinct of tenses" | Past tense for what a specific study did or found ("Lewis et al. modeled", "found", "improved"); present tense for general facts |
| "May hedge somewhat in evaluation" | Hedged: "These studies **suggest** a need…", "summaries **may** blur exact facts" |
| Word count shown at the end | Added "(Word count: 545)". The heading stays "References", as in your original |

**Length:** 545 words, counting from the first paragraph to the end of the scope paragraph, RQs included. That's under the 550 limit.


Files in this folder:
- `Group_A_Jason_final.docx`: **submit this one.** Clean, no comments, all tips applied.
- `Group_A_Jason_reordered.docx`: the first version with only the citation order changed, still showing Ken Ho's comments.
- `preview.html`: slides updated to match the final essay (12 slides).

## What changed for each comment

| # | Teacher's comment | What I changed |
|---|---|---|
| 0 | Use the long form in the title | Title is now "Why Retrieval-Augmented Generation (RAG) Fails at Multi-hop Reasoning" |
| 3 | Cite in reference-list order | All in-text citations now appear first as [1], [2], … [10]; the reference list follows that order |
| 4 | Vague pronoun "it" | "**This one-step retrieve-then-generate pipeline** works well on single-hop questions but becomes unreliable on multi-hop questions…" |
| 5 | Add an outline of the rest of the review | New last sentence in paragraph 1: "This review explains the cause of this failure, evaluates existing remedies, and outlines the proposed design." |
| 10 | Vague "this limitation" | "The original RAG system illustrates **this single-step recall gap**." |
| 12 | "Attempts" suggests several studies | Paragraph 4 now covers two lines of work: iterative retrieval (IRCoT [7]) and graph-based RAG (GraphRAG [8], survey [9]) |
| 13 | What kind of cost? | "at a higher **computation and time** cost"; IRCoT: more LLM calls, so longer inference time; GraphRAG: computation cost and indexing time grow with the corpus |
| 14 | "hard" → "difficult" | Changed |
| 15 | Report other studies' evaluations, not only yours | Added Tang & Yang [5] (MultiHop-RAG benchmark: current RAG is inadequate for multi-hop queries) and Han et al. [10] (RAG vs. GraphRAG: RAG is better on single-hop and detail, GraphRAG on multi-hop, no consistent winner) |
| 17 | Add research questions | Added RQ1 (second-hop recall), RQ2 (indexing time and query cost), RQ3 (answer accuracy) |
| 18 | Add DOIs; use recent journal articles; IEEE format | Every reference has a DOI. Added a 2026 journal article (Peng et al., *ACM Trans. Inf. Syst.*). Entries with more than six authors use "et al." per IEEE |
| Form | Avoid vague pronouns | "it proposes" → "a lighter intermediate design **that pre-connects**…" |
| Small | "But" at the start of a sentence | → "However," |

Comments 1, 2, 7, 8, 9, 11 and 16 were praise only, so nothing changed there.

## New sources (all checked online)

| New # | Source | Checked |
|---|---|---|
| [5] | Tang & Yang, MultiHop-RAG, arXiv:2401.15391 (2024) | arXiv page |
| [7] | Trivedi et al., IRCoT, ACL 2023, pp. 10014–10037, doi 10.18653/v1/2023.acl-long.557 | ACL Anthology |
| [9] | Peng et al., Graph RAG survey, ACM TOIS 44(2), 2026, doi 10.1145/3777378 | Crossref |
| [10] | Han et al., RAG vs. GraphRAG, arXiv:2502.11371 (2025) | arXiv page |

The DOIs for the existing references were also checked on the ACL Anthology and arXiv.

## Things to know
- **Length:** the body (title, name line and references not counted) is now **545 words**, inside the 500 ± 10% limit (450–550). Word may show a slightly different number because it counts "[1]" and the RQ labels as words.
- **RQ** means *research question*: the exact questions your study will answer. Ken Ho asked for them in his last comment, so keep them.
- **Read the new sentences yourself:** the claims about [5], [7] and [10] paraphrase each paper's own abstract. Read the abstracts before submitting, since you will be asked about them.
- **Only one journal article:** the teacher said "more recent journal articles". Adding one more journal paper would make this stronger.

## Slide changes to match
- **Slide 1:** the new exemplar-style title.
- **Slide 3:** adds the MultiHop-RAG finding [5].
- **New slide 7:** IRCoT, iterative retrieval with a time cost [7].
- **Slide 8:** GraphRAG now names the cost type, cites [9], and has Han et al.'s result [10] as the takeaway.
- **Slide 10:** the three research questions.
- **Slide 11:** recap and thank you.
- **Slide 12:** full IEEE reference list with DOIs.
