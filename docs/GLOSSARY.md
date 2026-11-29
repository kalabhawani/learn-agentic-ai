# Agentic AI Glossary

Plain-language definitions for the terms used throughout this project.

| Term | Meaning |
|---|---|
| AI (Artificial Intelligence) | Computer systems performing tasks that normally require human-like intelligence. |
| Agent | A system that works toward a goal by deciding on steps and taking actions within defined limits. |
| Agentic AI | AI systems designed to pursue goals through multi-step decisions and actions, often using tools. |
| LLM | Large language model; an AI model trained to understand and generate language. |
| Prompt | Instructions or context provided to a model. |
| Tool | A function or service an agent can call, such as searching approved documents or calculating a value. |
| Tool calling | The process of a model requesting that an application execute a defined tool. |
| Agent loop | The repeated cycle of observing information, deciding what to do, acting, and checking the result. |
| State | Information retained while a task or workflow is running. |
| Memory | Information stored for later use; it may be short-term (task context) or long-term (persisted knowledge). |
| Planning | Breaking a goal into smaller steps and deciding their order. |
| Orchestration | Coordinating steps, tools, or multiple agents in a workflow. |
| Multi-agent system | A system where multiple agents with different roles collaborate or hand work to one another. |
| RAG | Retrieval-augmented generation; retrieving relevant information and supplying it to a model before it answers. |
| Embedding | A numerical representation of content used to compare semantic similarity. |
| Vector database | A database designed to store and search vector representations. |
| Guardrail | A rule or control that limits unsafe or unwanted behavior. |
| Human-in-the-loop | A workflow where a person reviews, approves, or takes over important decisions. |
| Prompt injection | Malicious or untrusted content that attempts to override an AI system's instructions. |
| Evaluation | Testing an AI system against defined examples and quality criteria. |
| Observability | Logs, traces, and metrics that help explain what a system did and why. |
| Latency | The time taken to produce a response or complete an operation. |
| Token | A unit of text processed by a language model; billing often depends partly on token usage. |
| API key | A secret credential used by an application to authenticate to a service. Never commit it to source control. |

## Chatbot vs agent

A basic chatbot primarily responds to a message. An agentic system can additionally choose from approved tools, perform multiple steps, inspect results, and decide whether the goal is complete. The distinction is about the workflow and level of action—not simply whether the system uses an LLM.
