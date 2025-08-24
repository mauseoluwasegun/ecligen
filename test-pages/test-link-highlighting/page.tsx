"use client";

import { Markdown } from "@/components/ui/markdown";

const testMarkdown = `
# Link Highlighting Test

This is a test of the enhanced link highlighting system with various types of links.

## External Links
Here are some external links that should be highlighted in blue:
- [TechCrunch](https://techcrunch.com) - Technology news
- [OpenAI](https://openai.com) - AI research company
- [GitHub](https://github.com) - Code repository platform

## Internal Links
These are internal links (no special coloring):
- [Home](/home)
- [About](/about)
- [Contact](/contact)

## Email Links
Email links should be highlighted in green:
- [Contact us](mailto:hello@example.com)
- [Support](mailto:support@company.com)

## Mixed Content
News coverage on artificial intelligence and machine learning tech, the companies building them, and the ethical issues AI raises today. This encompasses [generative AI](https://techcrunch.com/tag/generative-ai), [large language models](https://openai.com/research), and [AI safety](https://www.anthropic.com/safety).

For more information, you can [email our team](mailto:ai-team@company.com) or visit our [documentation](https://docs.example.com).

## Link in Code
Sometimes links appear in code blocks:
\`\`\`
Visit https://example.com for more info
\`\`\`

## Inline Code with Links
You can also have \`https://example.com\` in inline code, or reference [API documentation](https://api.example.com/docs) in text.
`;

export default function TestLinkHighlighting() {
  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-3xl font-bold">🔗 Link Highlighting Test</h1>
        <p className="text-muted-foreground">
          Testing enhanced link highlighting with different link types and colors
        </p>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Markdown with Enhanced Links</h2>
          <div className="border rounded-lg p-6 bg-background">
            <Markdown>{testMarkdown}</Markdown>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Link Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-blue-600 mb-2">External Links</h3>
              <ul className="text-sm space-y-1">
                <li>• Blue color theme</li>
                <li>• External arrow icon ↗</li>
                <li>• Opens in new tab</li>
                <li>• Hover background effect</li>
                <li>• Domain tooltip</li>
              </ul>
            </div>
            
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-green-600 mb-2">Email Links</h3>
              <ul className="text-sm space-y-1">
                <li>• Green color theme</li>
                <li>• Opens email client</li>
                <li>• Hover background effect</li>
                <li>• Accessible focus states</li>
              </ul>
            </div>
            
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-primary mb-2">Internal Links</h3>
              <ul className="text-sm space-y-1">
                <li>• Primary color theme</li>
                <li>• Same tab navigation</li>
                <li>• Consistent styling</li>
                <li>• Focus ring support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
