import React, { useState } from 'react';
import { Heading, Text, Link, Code, List, Label, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const TypographyCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');

  const sampleCode = `import { Heading, Text, Link, Code, List, Label } from 'ifra-ui';

export function TypographyExample() {
  return (
    <div>
      <Heading level={1}>Enterprise Heading H1</Heading>
      <Text size="md" color="#64748b">
        Body text paragraph with custom color styling.
      </Text>
      <Link href="https://example.com" external>
        Documentation Link →
      </Link>
      <Code>npm install ifra-ui</Code>
      <List items={['Design Token System', 'Accessible React Components']} />
    </div>
  );
}`;

  const propsData = [
    { name: 'Heading', type: 'level: 1|2|3|4|5|6', defaultVal: '2', description: 'Semantic heading component.' },
    { name: 'Text', type: 'size: xs|sm|md|lg|xl, weight: regular|medium|semibold|bold', defaultVal: "'md'", description: 'Paragraph text element.' },
    { name: 'Link', type: 'href: string, external: boolean', defaultVal: 'false', description: 'Styled anchor hyperlink.' },
    { name: 'Code', type: 'children: ReactNode', defaultVal: '-', description: 'Inline code snippet styling.' },
    { name: 'List', type: 'items: ReactNode[], ordered: boolean', defaultVal: 'false', description: 'Unordered or ordered list component.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 2 / Typography
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Typography System
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Typography, Heading, Text, Link, Code, List, and Label.
        </p>
      </div>

      <Tabs
        tabs={[
          { id: 'preview', label: '👁️ Preview' },
          { id: 'code', label: '💻 Code Example' },
          { id: 'docs', label: '📖 Documentation' },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        variant="pills"
      />

      {activeTab === 'preview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <Card variant="elevated">
            <CardHeader><CardTitle>Headings Scale</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Heading level={1}>Heading 1 (4XL)</Heading>
              <Heading level={2}>Heading 2 (3XL)</Heading>
              <Heading level={3}>Heading 3 (2XL)</Heading>
              <Heading level={4}>Heading 4 (XL)</Heading>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Body Text, Code & Links</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Text size="lg" weight="semibold">Large Semibold Body Text</Text>
              <Text size="md">Regular Body Text: IfraUI design system provides consistent font scales and line heights.</Text>
              <div>
                <Label>Inline Code Example:</Label>
                <div style={{ marginTop: '4px' }}>
                  Run <Code>npm install ifra-ui</Code> to get started.
                </div>
              </div>
              <div>
                <Link href="#" external>External Reference Link ↗</Link>
              </div>
              <List items={['Design Token System', 'Accessible React Components', 'TypeScript Standard Exports']} />
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Typography Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Typography Component Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
