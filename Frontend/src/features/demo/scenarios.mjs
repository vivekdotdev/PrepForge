const catalog = {
  node: ['Node.js', 'Explain how an asynchronous HTTP request is handled in Node.js.'],
  rest: ['REST APIs', 'Design endpoints and status codes for expense creation and listing.'],
  sql: ['SQL', 'Write a query that groups expenses by category and totals each group.'],
  tests: ['Automated tests', 'Describe an integration test for creating an expense and reading it back.'],
  react: ['React', 'How would you separate form state from the fetched expense list?'],
  a11y: ['Accessibility', 'Explain how you would verify a form using only the keyboard.'],
  css: ['CSS layouts', 'Explain when you would choose Grid over Flexbox for an editor layout.'],
};

export const scenarios = [
  {
    id: 'backend',
    title: 'Junior Backend Engineer',
    job: 'A fictional team needs someone who can build Node.js REST APIs, query relational data with SQL, and write automated tests.',
    candidate: 'A fictional candidate built a Node.js REST API for an expense tracker backed by MongoDB.',
    required: ['node', 'rest', 'sql', 'tests'],
    evidence: ['node', 'rest'],
    story: 'Built REST endpoints for an expense tracker using Node.js and MongoDB.',
  },
  {
    id: 'frontend',
    title: 'Junior Frontend Engineer',
    job: 'A fictional team needs someone who can build React interfaces, design responsive CSS layouts, and verify accessibility.',
    candidate: 'A fictional candidate built a responsive React interface for a task board using CSS Grid.',
    required: ['react', 'css', 'a11y'],
    evidence: ['react', 'css'],
    story: 'Built a responsive task-board interface using React and CSS Grid.',
  },
];

export function getSamplePlan(id) {
  const scenario = scenarios.find(item => item.id === id);
  if (!scenario) throw new RangeError('Unknown sample scenario');
  const evidence = new Set(scenario.evidence);
  const matched = scenario.required.filter(skill => evidence.has(skill));
  const gaps = scenario.required.filter(skill => !evidence.has(skill));
  return {
    matched: matched.map(skill => catalog[skill][0]),
    gaps: gaps.map(skill => catalog[skill][0]),
    questions: [...gaps, ...matched].map(skill => ({
      skill: catalog[skill][0],
      prompt: catalog[skill][1],
      supported: evidence.has(skill),
    })),
    days: [
      { title: 'Tell your project story', task: 'Explain the problem, one choice you made, and what you would improve.' },
      ...gaps.map(skill => ({
        title: 'Practice ' + catalog[skill][0],
        task: catalog[skill][1],
      })),
      { title: 'Rehearse aloud', task: 'Give one technical answer and one behavioral answer. Keep claims tied to evidence.' },
    ],
    story: scenario.story,
  };
}
