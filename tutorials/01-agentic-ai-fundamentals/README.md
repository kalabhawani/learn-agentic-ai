# Lesson 1: What Is Agentic AI?

**Level:** Beginner  
**Audience:** Everyone  
**Estimated time:** 25–35 minutes  
**Prerequisites:** None

## Learning objectives

By the end of this lesson, you should be able to:

- Explain AI, an LLM, a chatbot, and an AI agent in plain language.
- Describe the basic agent loop.
- Identify when an agent is useful—and when ordinary automation is better.
- Recognize why tools, permissions, and human approval matter.

## 1. Start with a familiar example

Imagine asking a digital assistant: “Help me plan a two-day trip.”

A simple chatbot might suggest an itinerary based on what it already knows. An agentic travel-planning workflow could do more:

1. Clarify the destination, dates, and budget.
2. Search approved travel information sources.
3. Compare options against the budget.
4. Draft an itinerary.
5. Ask you to review it before booking anything.

The important difference is not that the agent is “more intelligent.” It is that the system can work through steps, use approved tools, inspect results, and decide what to do next.

## 2. The key terms

- **AI:** The broad field of building systems that perform tasks associated with intelligence.
- **LLM:** A language model that can understand and generate text.
- **Chatbot:** A conversational interface that responds to user messages.
- **Agent:** A system that pursues a goal through decisions and actions, within boundaries.
- **Tool:** A capability made available to the agent, such as a calculator or an approved search function.

See the [glossary](../../docs/GLOSSARY.md) for more terms.

## 3. The basic agent loop

An agent commonly follows this cycle:

```mermaid
flowchart TD
    A[Receive a goal] --> B[Observe context]
    B --> C[Decide the next step]
    C --> D{Need an approved tool?}
    D -- Yes --> E[Call the tool]
    E --> F[Inspect the result]
    F --> C
    D -- No --> G[Respond or finish]
    G --> H{Goal complete?}
    H -- No --> C
    H -- Yes --> I[Stop]
```

The loop must have limits: allowed tools, maximum steps, timeouts, and a clear stopping condition. Otherwise, a system can repeat actions or spend more resources than intended.

## 4. Chatbot, automation, and agent compared

| Approach | How it works | Example |
|---|---|---|
| Chatbot | Responds to a message | Explains a travel destination |
| Traditional automation | Follows a predefined sequence | Sends a scheduled report every Monday |
| Agentic workflow | Chooses among permitted next steps based on the goal and results | Researches options, compares them, and drafts a plan for review |

These approaches can be combined. A reliable product often uses ordinary code for predictable steps and an AI model only where language understanding or flexible decisions add value.

## 5. Where agents can help

- **Research:** Gather information and prepare a source-backed summary.
- **Business operations:** Classify requests and draft workflow actions.
- **Data:** Explore a dataset and explain patterns.
- **Software engineering:** Review code, suggest fixes, and draft tests.
- **Customer support:** Retrieve approved answers and escalate uncertain cases.

## 6. Safety: capability needs boundaries

An agent should only receive the tools and permissions it needs. Start with read-only access where possible. Require human approval before sending messages, spending money, changing records, deleting data, or making other consequential changes.

Never put passwords, API keys, or private customer data into public examples.

## 7. Check your understanding

1. What is one difference between a chatbot and an agent?
2. What is a tool in an agentic system?
3. Why should an agent have a maximum number of steps?
4. Give one example where traditional automation is better than an agent.
5. Which actions should require human approval?

## 8. Mini exercise

Choose a task you do regularly—for example, preparing a weekly status report.

Write down:
- The goal
- The information needed
- Three possible steps
- Any tools that might help
- One action that should require your approval
- A condition that tells the system to stop

**Expected outcome:** A one-page outline of a bounded agent workflow.

## Next lesson

[Lesson 2: Anatomy of an AI Agent](../02-anatomy-of-an-agent/README.md) — identify the model, instructions, tools, state, and guardrails that make up an agent.
