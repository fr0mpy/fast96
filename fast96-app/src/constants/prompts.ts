import { AIPrompt } from '../types';

// Pre-made AI prompts for external LLM assistance
export const AI_PROMPTS: AIPrompt[] = [
  {
    id: 'refeed-suitable',
    title: 'Is my refeed meal suitable?',
    prompt: `I've just completed a 96-hour (4-day) water fast and I'm planning my refeed meals. Here's what I'm planning to eat:

[PASTE YOUR MEAL PLAN HERE]

Please evaluate:
1. Is this meal appropriate for breaking a 96-hour fast?
2. Are the portion sizes reasonable?
3. What order should I eat these foods?
4. Are there any foods I should avoid or add?
5. How long should I wait between meals?`,
    category: 'refeed',
  },
  {
    id: 'symptom-check',
    title: "I'm feeling a symptom - is this normal?",
    prompt: `I'm currently on hour [X] of a 96-hour water fast.

I'm experiencing the following symptom(s):
[DESCRIBE YOUR SYMPTOMS]

Is this normal during an extended fast? Should I be concerned? What can I do to alleviate this?`,
    category: 'symptoms',
  },
  {
    id: 'plan-refeed',
    title: 'Help me plan a gentle refeed meal',
    prompt: `I'm about to complete a 96-hour water fast and need help planning my refeed meals.

I have access to these ingredients:
[LIST YOUR AVAILABLE INGREDIENTS]

Please help me plan:
1. What to eat first (breaking the fast)
2. Second meal (2-4 hours later)
3. Third meal (4-6 hours later)
4. General eating plan for the next 24-48 hours

Keep portions small and foods gentle on the digestive system.`,
    category: 'planning',
  },
  {
    id: 'day-expectations',
    title: 'What should I expect on this day?',
    prompt: `I'm on Day [X] of a 96-hour (4-day) water fast.

What should I expect today in terms of:
1. Energy levels
2. Hunger patterns
3. Mental clarity
4. Physical sensations
5. Metabolic changes happening in my body

Also, any tips for getting through this day successfully?`,
    category: 'general',
  },
  {
    id: 'break-safely',
    title: 'Help me break my fast safely',
    prompt: `I'm on hour [X] of a planned 96-hour fast, but I need to break it early.

Reason: [OPTIONAL - EXPLAIN WHY]

Please advise:
1. What should I eat first?
2. How much should I eat?
3. How long should I wait before eating more?
4. What foods should I avoid?
5. Any other precautions I should take?`,
    category: 'refeed',
  },
  {
    id: 'fasting-benefits',
    title: 'Benefits of prolonged fasting',
    prompt: `Please explain the potential benefits of a 96-hour (4-day) water fast, including:

1. Autophagy and cellular cleanup
2. Metabolic changes
3. Hormonal effects (insulin, HGH, etc.)
4. Mental/cognitive effects
5. Immune system effects

Please include:
- Timeline of when each benefit typically occurs
- Scientific evidence or research behind these claims
- Any important caveats or considerations`,
    category: 'general',
  },
];

// Deep link URLs for AI assistants
export const AI_DEEP_LINKS = {
  claude: 'https://claude.ai/new',
  chatgpt: 'https://chat.openai.com/',
  gemini: 'https://gemini.google.com/',
} as const;

export type AIDeepLinks = typeof AI_DEEP_LINKS;
