# Exercises: Agentic AI Foundations

Complete these after [Lesson 1](../tutorials/01-agentic-ai-fundamentals/README.md).

## Exercise 1 — Explain it simply

Explain the difference between a chatbot and an AI agent to someone who has never used AI. Use your own example.

## Exercise 2 — Choose the right approach

For each task, decide whether a chatbot, traditional automation, or agentic workflow is the best starting point. Explain why.

1. Convert a fixed CSV file to JSON every night.
2. Answer questions using a fixed product FAQ.
3. Research three possible vendors, compare them against criteria, and draft a recommendation.
4. Send an invoice reminder on a fixed date.

## Exercise 3 — Design a bounded agent

Choose a task and fill in:

- Goal:
- Inputs:
- Allowed tools:
- Actions requiring human approval:
- Maximum steps:
- Stop condition:
- What should happen if a tool fails?

## Exercise 4 — Run the first example

Run `examples/01-first-agent` and answer:

1. Which functions are available as tools?
2. Where is the tool allowlist defined?
3. What prevents the loop from running forever?
4. What happens if the tool throws an error?

## Reflection

What is one risk of giving an AI agent unrestricted access to email, files, or financial actions? What boundary would you add first?

## Suggested answers

- Exercise 2: fixed, repeatable transformations and schedules usually suit traditional automation; FAQ answers may suit retrieval-backed chat; flexible research and comparison may benefit from a bounded agent.
- Exercise 4: tools are registered in the `tools` object; `maxSteps` bounds the loop; errors are caught and mark the task as failed.

There can be more than one good design. The important part is explaining the trade-offs and safety boundaries.
