export type GenerateInput = { brand: string; pageType: string; tone: string; audience: string; sourceText?: string; keywords?: string; };

const pageMap: Record<string, string[]> = {
  landing: ['Hero headline', 'Subheadline', 'Benefits', 'Call to action'],
  about: ['Mission', 'Story', 'Values', 'CTA'],
  service: ['Service promise', 'Process', 'Why choose us', 'CTA'],
  product: ['Product positioning', 'Features', 'Use cases', 'CTA'],
  faq: ['Questions', 'Answers', 'Support CTA']
};

export function generatePageCopy(input: GenerateInput) {
  const sections = pageMap[input.pageType] || pageMap.landing;
  const keywords = input.keywords ? ` Keywords: ${input.keywords}.` : '';
  const sourceHint = input.sourceText ? ` Inspired by the scraped page context: ${input.sourceText.slice(0, 500)}...` : '';
  return sections.map((section, i) => ({
    title: section,
    body: `${section} for ${input.brand}: ${buildSentence(input, i)}${keywords}${sourceHint}`
  }));
}

function buildSentence(input: GenerateInput, index: number) {
  const ideas = [
    `Speak to ${input.audience || 'your ideal customers'} with a ${input.tone || 'clear'} voice that explains the value instantly.`,
    `Show how ${input.brand} solves a real problem while staying practical, trustworthy, and conversion focused.`,
    `Make the next step obvious with copy that feels specific to the brand rather than generic.`,
    `Use concise messaging that can be pasted into a website section and refined by the marketing team.`
  ];
  return ideas[index % ideas.length];
}
