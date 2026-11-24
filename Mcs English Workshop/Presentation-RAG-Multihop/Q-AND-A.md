# Q&A prep: Why Retrieval-Augmented Generation (RAG) Fails at Multi-hop Reasoning

You get 1 minute, so keep each answer to 2–3 sentences. If you don't know: *"Good question. That's something my study would need to test."*

## Basics

**Q1. What is a multi-hop question?**
A question that needs two or more facts from different places. For example, "Where was the director of Inception born?" needs who directed it, then where that person was born.

**Q2. What is an entity?**
A name of a real thing in the text: a person, film or place, like "Nolan" or "London". It's different from a token, which is just a piece of a word the model reads.

**Q3. What is a chunk?**
A short piece of a document, about a paragraph. RAG cuts documents into chunks and retrieves whole chunks.

## About the problem

**Q4. Why not just retrieve more passages (a bigger k)?**
More passages means more noise and higher cost. The hop-2 passage can still rank low, because the question never mentions "Nolan".

**Q5. Can't the language model just know the answer from memory?**
Sometimes, but memory can be wrong or out of date. RAG is used so answers come from real sources, so we need retrieval to find both facts.

## About the literature

**Q6. Which of the three methods is best?**
It depends on the question. IRCoT and GraphRAG find hop 2 better but cost more, and Han et al. found no clear winner between RAG and GraphRAG.

**Q7. Why is IRCoT slow?**
It calls the search and the language model again after every reasoning step. A 2-hop question needs at least two rounds.

**Q8. What's wrong with GraphRAG?**
It builds a graph for the whole corpus before any question is asked, so indexing time and cost grow with the data. Its summaries can also lose exact details.

## About your proposal

**Q9. How is entity bridging different from GraphRAG?**
GraphRAG links everything and writes summaries. Bridging only links chunks that share a useful entity, so it should be much cheaper. That's what RQ2 will test.

**Q10. How do you decide which entities to bridge?**
Entities that appear in more than one chunk and are likely to be asked about, such as names and titles. Not every word.

**Q11. What if a bridge is wrong?**
Then an extra, irrelevant chunk comes back. RQ3 and the failure-case analysis will check how often that hurts the answer.

**Q12. Do you have results?**
Not yet. This is a literature review and a proposal. The next step is to test it on HotpotQA and 2WikiMultiHopQA.

**Q13. How will you measure success?**
Second-hop recall for RQ1, indexing time and query cost for RQ2, and answer accuracy for RQ3, all compared with standard RAG and GraphRAG.
