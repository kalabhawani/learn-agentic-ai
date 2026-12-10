# Example 2: A Tool-Using AI Agent (Ollama + Node.js)

In Example 1, the agent loop used a fixed decision. In this example, a **local language model chooses which approved tool to call**.

The model runs locally through Ollama. No hosted AI API key is required.

## What you will learn

- How an LLM requests a tool call
- How your application validates and executes that request
- How tool results are returned to the model
- How an agent loop continues until the model gives a final answer
- Why tools must be allowlisted and bounded

## Architecture

```text
User task
   |
   v
Node.js agent --------------------+
   |                              |
   v                              |
Ollama local model                |
   |                              |
   | tool call request             |
   v                              |
Validate tool name and arguments  |
   |                              |
   v                              |
Execute approved local tool       |
   |                              |
   v                              |
Send tool result back to model ---+
   |
   v
Final answer
```

## Requirements

- Node.js 20 or later
- [Ollama](https://ollama.com/) installed and running
- A tool-calling model such as `qwen3:4b`

Check your tools:

```bash
node --version
ollama --version
```

Pull the model once:

```bash
ollama pull qwen3:4b
```

Make sure the Ollama service is running. On macOS, opening the Ollama application normally starts it. You can check the local API:

```bash
curl http://localhost:11434/api/tags
```

## Run the example

From this directory:

```bash
npm start
```

Try asking:

```text
What is 19 plus 23? Use the calculator tool.
```

You can also pass a task directly:

```bash
node index.js "Calculate 125 multiplied by 8 using the calculator tool."
```

The model may decide whether a tool is needed. The exact wording and number of steps can vary.

## How it works

1. The application sends the user's task, tool descriptions, and available tool schemas to Ollama.
2. The model may return one or more tool-call requests.
3. The application checks each requested tool against its allowlist.
4. The application validates arguments and executes the local function.
5. Tool results are added to the conversation and sent back to the model.
6. The loop ends when the model returns a normal response or the step limit is reached.

**Important:** The model proposes actions; your application controls what is actually executed.

## Project files

- `index.js` — agent loop, Ollama request, tool definitions, validation, and execution.
- `package.json` — run command and Node.js requirement.

## Safety boundaries

- Only tools registered in the `tools` object can run.
- Tool arguments are validated before execution.
- The loop has a maximum number of model turns.
- This example only performs local arithmetic; it does not access files, email, or external accounts.
- Do not expose the Ollama API or add sensitive actions without authentication, permission checks, and human approval.

## Try changing it

1. Ask the agent to add two numbers.
2. Add a `multiply` tool and its JSON schema.
3. Ask a question that does not require a tool.
4. Try an unknown tool name and confirm it is rejected.
5. Lower `MAX_TURNS` and observe the stopping behavior.

## Troubleshooting

**Connection refused:** Start Ollama and check `http://localhost:11434`.

**Model not found:** Run `ollama pull qwen3:4b` and confirm the model name with `ollama list`.

**No tool call:** Some models may answer directly. Ask explicitly to use the calculator tool. Tool selection is model-dependent.

## Next step

In the next example, we can add conversation memory and multiple tools, then compare a simple tool loop with a graph-based workflow.
