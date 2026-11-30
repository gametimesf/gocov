// defines the <type> portion of '<type>(<scope>): <subject>'
// this is the default, but specifying here for an easy reference
const validTypes = [
  "build",
  "chore",
  "ci",
  "docs",
  "feat",
  "fix",
  "perf",
  "refactor",
  "revert",
  "style",
  "test",
];

module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [2, "always", validTypes],
  },
};

// Agent commit metadata (gametimesf/sdlc-agent-utils). A coding agent's
// commit can end with a line like `Agent-Session: id=...,harness=...` or
// `SDLC-Run: id=...` that links the commit to the agent session. Those lines
// have no length limit. Every other line keeps the limit above.
{
  const config = module.exports;
  const isAgentMetadata = (line) => /^(Agent-Session|SDLC-Run): id=/.test(line);
  const rules = {};
  for (const part of ["body", "footer"]) {
    const name = `${part}-max-line-length`;
    const [level = 2, when = "always", max = 100] = (config.rules || {})[name] || [];
    if (level === 0) continue;
    rules[`${name}-except-agent-metadata`] = (parsed, _when, limit) => [
      (parsed[part] || "")
        .split("\n")
        .every((line) => line.length <= limit || isAgentMetadata(line)),
      `${part}'s lines must not be longer than ${limit} characters`,
    ];
    config.rules = {
      ...config.rules,
      [name]: [0],
      [`${name}-except-agent-metadata`]: [level, when, max],
    };
  }
  config.plugins = [...(config.plugins || []), { rules }];
}
