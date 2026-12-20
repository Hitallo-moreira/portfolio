// Items wrapped in { t: 'key' } are translated (stack.<key>); plain strings are tool names.

type StackItem = (string | { t: string });

interface StackGroup {
  key: string;
  items: StackItem[];
}

export const STACK_GROUPS : StackGroup[] = [
  { key: 'frontend', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript'] },
  { key: 'frameworks', items: ['React', 'Next.js', 'Vue', 'Redux Toolkit'] },
  { key: 'backend', items: ['Node.js', 'Express', { t: 'restApis' }, { t: 'auth' }, 'Java'] },
  { key: 'database', items: ['PostgreSQL', 'Neon (serverless Postgres)', 'JSON Server'] },
  { key: 'mobile', items: ['React Native'] },
  { key: 'styling', items: ['Sass', 'styled-components', 'Material UI'] },
  { key: 'ecommerce', items: ['Magento'] },
  { key: 'quality', items: ['Cypress', 'Git', 'Vite', 'Vercel'] },
];

export const STACK_COUNT = STACK_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
