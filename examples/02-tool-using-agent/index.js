// Example 2: A local-model tool-using agent.
// The LLM proposes tool calls. This application validates and executes
// only the tools explicitly registered below.

const OLLAMA_URL = process.env.OLLAMA_URL ?? "http://localhost:11434";
const MODEL = process.env.OLLAMA_MODEL ?? "qwen3:4b";
const MAX_TURNS = 5;

const tools = {
  add({ a, b }) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      throw new TypeError("Both a and b must be finite numbers.");
    }
    return a + b;
  },
  multiply({ a, b }) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      throw new TypeError("Both a and b must be finite numbers.");
    }
    return a * b;
  },
};

const toolDefinitions = [
  {
    type: "function",
    function: {
      name: "add",
      description: "Add two numbers and return their sum.",
      parameters: {
        type: "object",
        properties: {
          a: { type: "number", description: "First number" },
          b: { type: "number", description: "Second number" },
        },
        required: ["a", "b"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "multiply",
      description: "Multiply two numbers and return the product.",
      parameters: {
        type: "object",
        properties: {
          a: { type: "number", description: "First number" },
          b: { type: "number", description: "Second number" },
        },
        required: ["a", "b"],
      },
    },
  },
];

function executeTool(name, args) {
  if (!Object.hasOwn(tools, name)) {
    throw new Error(`Tool is not allowed: ${name}`);
  }

  if (!args || typeof args !== "object" || Array.isArray(args)) {
    throw new TypeError("Tool arguments must be a JSON object.");
  }

  return tools[name](args);
}

async function askModel(messages) {
  const response = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      messages,
      tools: toolDefinitions,
      stream: false,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Ollama request failed (${response.status}): ${details}`);
  }

  return response.json();
}

async function runAgent(userTask) {
  const messages = [
    {
      role: "system",
      content:
        "You are a helpful assistant. Use the available tools when calculations are needed. " +
        "Never claim a tool was executed unless you receive its result. " +
        "After receiving tool results, explain the answer clearly.",
    },
    { role: "user", content: userTask },
  ];

  for (let turn = 1; turn <= MAX_TURNS; turn += 1) {
    console.log(`\nAgent turn ${turn}/${MAX_TURNS}`);

    const result = await askModel(messages);
    const assistantMessage = result.message;

    if (!assistantMessage) {
      throw new Error("Ollama returned no assistant message.");
    }

    messages.push(assistantMessage);

    const toolCalls = assistantMessage.tool_calls ?? [];

    if (toolCalls.length === 0) {
      console.log("\nFinal answer:");
      console.log(assistantMessage.content || "(The model returned an empty response.)");
      return;
    }

    for (const call of toolCalls) {
      const name = call.function?.name;
      const args = call.function?.arguments ?? {};

      console.log(`Requested tool: ${name}`);
      console.log("Arguments:", args);

      try {
        const toolResult = executeTool(name, args);
        console.log("Tool result:", toolResult);

        messages.push({
          role: "tool",
          tool_name: name,
          content: JSON.stringify({ ok: true, result: toolResult }),
        });
      } catch (error) {
        console.log("Tool rejected:", error.message);

        messages.push({
          role: "tool",
          tool_name: name ?? "unknown",
          content: JSON.stringify({ ok: false, error: error.message }),
        });
      }
    }
  }

  console.log("\nAgent stopped: maximum turn limit reached.");
  console.log("No further tool calls will be executed.");
}

const userTask =
  process.argv.slice(2).join(" ") ||
  "What is 19 plus 23? Please use the calculator tool.";

runAgent(userTask).catch((error) => {
  console.error("\nAgent error:", error.message);
  process.exitCode = 1;
});
