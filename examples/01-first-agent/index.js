// A tiny, dependency-free agent loop.
// This example uses deterministic JavaScript decisions, not an LLM API.
// It demonstrates the control flow that a model-backed agent can use.

const tools = {
  add({ a, b }) {
    if (typeof a !== "number" || typeof b !== "number") {
      throw new TypeError("Both a and b must be numbers.");
    }
    return a + b;
  },
};

const task = {
  goal: "Calculate the total of 19 and 23.",
  steps: 0,
  maxSteps: 5,
  status: "running",
};

let observation = "The user asked for a total.";

while (task.status === "running" && task.steps < task.maxSteps) {
  task.steps += 1;
  console.log(`\nStep ${task.steps}: ${observation}`);

  // In a model-backed agent, the model would choose the next action.
  // Here, a fixed decision keeps the first example easy to understand.
  const action = {
    tool: "add",
    input: { a: 19, b: 23 },
  };

  if (!Object.hasOwn(tools, action.tool)) {
    task.status = "failed";
    observation = `Tool not allowed: ${action.tool}`;
    break;
  }

  try {
    const result = tools[action.tool](action.input);
    observation = `Tool result: ${result}`;
    console.log(observation);

    task.status = "completed";
    console.log(`\nAgent finished: ${result}`);
  } catch (error) {
    task.status = "failed";
    console.error(`Tool error: ${error.message}`);
  }
}

if (task.status === "running") {
  task.status = "stopped";
  console.log("\nAgent stopped because it reached the maximum step count.");
}

console.log(`Final status: ${task.status}`);
