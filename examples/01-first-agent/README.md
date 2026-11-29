# Example 1: Your First Agent Loop

A tiny, dependency-free JavaScript example showing how an agent can select an approved tool, inspect its result, and stop.

## Requirements

- Node.js 20 or later

Check your installation:

```bash
node --version
npm --version
```

## Run it

From this directory:

```bash
npm start
```

Or run the file directly:

```bash
node index.js
```

Expected output includes:

```text
Tool result: 42
Agent finished: 42
Final status: completed
```

## What to notice

1. The `tools` object is an allowlist: only registered functions can be called.
2. The task has a maximum step count.
3. The tool validates its input.
4. The loop inspects the tool result and then stops.

This is a teaching example, not a full autonomous AI agent. The decision is deliberately hard-coded so you can understand the control flow before adding a language model.

## Try changing it

- Change the two numbers.
- Add a `multiply` tool.
- Try calling a tool name that is not in the allowlist.
- Set `maxSteps` to 1 and observe the stopping behavior.

Do not connect real-world actions or credentials until you understand tool permissions and approval boundaries.
