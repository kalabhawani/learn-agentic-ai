# Learning Roadmap

This roadmap moves from plain-language concepts to production-minded agent systems. You can follow it as a non-technical learner, a developer, or a team lead. Developer lessons use JavaScript, Node.js, and TypeScript, but the core ideas are explained without assuming a programming background.

## Phase 1 — Understand the foundations

| Module | Topics | You should be able to… |
|---|---|---|
| 1. Agentic AI fundamentals | AI, LLMs, chatbots vs agents, autonomy, agent loop | Explain what makes a system agentic |
| 2. Anatomy of an agent | Goal, instructions, model, tools, state, guardrails | Identify the parts of a simple agent |
| 3. Planning and decisions | Tasks, steps, observations, stopping conditions | Describe how an agent decides what to do next |

**Milestone:** Explain an agent using a real-world example and draw its basic workflow.

## Phase 2 — Developer foundations

| Module | Topics | You should be able to… |
|---|---|---|
| 4. Node.js setup | Node.js, npm, modules, environment variables | Run a small JavaScript project |
| 5. TypeScript essentials | Types, interfaces, unions, async/await | Add basic type safety to agent code |
| 6. Model connections | Model APIs, messages, structured output, cost awareness | Connect an application to a model safely |

**Milestone:** Run a minimal model-backed assistant without exposing secrets.

## Phase 3 — Build useful agents

| Module | Topics | You should be able to… |
|---|---|---|
| 7. First agent loop | Observe, decide, act, repeat, stop | Build a bounded agent loop |
| 8. Tools and function calling | Tool schemas, validation, allowlists, errors | Let an agent call approved functions |
| 9. Memory and knowledge | Conversation state, files, embeddings, RAG | Ground answers in trusted information |
| 10. Planning and workflows | Decomposition, retries, branching, checkpoints | Build a multi-step workflow |

**Milestone:** Build a task-focused agent with tools, validation, and a clear stopping rule.

## Phase 4 — Multi-agent systems

| Module | Topics | You should be able to… |
|---|---|---|
| 11. Multi-agent patterns | Specialist roles, supervisor, handoffs | Choose when multiple agents are useful |
| 12. Orchestration | State, shared context, routing, failure recovery | Coordinate agents predictably |
| 13. Human-in-the-loop | Approval gates, escalation, audit trail | Keep people in control of consequential actions |

**Milestone:** Build a small workflow with two specialist agents and a human approval step.

## Phase 5 — Responsible production systems

| Module | Topics | You should be able to… |
|---|---|---|
| 14. Security and safety | Least privilege, prompt injection, data handling | Reduce tool and data risks |
| 15. Testing and evaluation | Unit tests, scenarios, quality measures | Measure whether an agent behaves reliably |
| 16. Observability | Logs, traces, costs, latency, errors | Diagnose failures and monitor usage |
| 17. Deployment and CI/CD | Configuration, containers, pipelines, rollback | Ship changes safely |

**Milestone:** Prepare an agent for a controlled production pilot.

## Phase 6 — Capstone projects

Choose one or more projects:

- Research assistant that gathers sources and produces a cited brief
- Business operations assistant that drafts actions for human approval
- Data analyst that explores a supplied dataset and explains findings
- Software engineering assistant that reviews code and proposes tests
- Customer support assistant that retrieves approved knowledge and escalates uncertain cases

## How to use this roadmap

1. Read the lesson before running code.
2. Run examples exactly as documented.
3. Complete exercises without looking at solutions first.
4. Change one thing at a time and observe the result.
5. Record limitations, costs, and safety considerations.

**Important:** An agent does not need unrestricted autonomy. Prefer the smallest amount of autonomy that safely completes the task.
