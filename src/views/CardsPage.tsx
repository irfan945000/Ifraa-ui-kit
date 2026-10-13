import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button, Badge, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const CardsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [variant, setVariant] = useState<'elevated' | 'outlined' | 'flat'>('elevated');

  const sampleCode = `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button } from 'ifra-ui';

export function CardExample() {
  return (
    <Card variant="elevated" hoverable>
      <CardHeader>
        <CardTitle>Project Dashboard</CardTitle>
        <CardDescription>Overview of your active repositories and metrics.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Main content area inside the card container.</p>
      </CardContent>
      <CardFooter>
        <Button size="sm" variant="primary">View Project</Button>
      </CardFooter>
    </Card>
  );
}`;

  const propsData = [
    { name: 'variant', type: "'elevated' | 'outlined' | 'flat'", defaultVal: "'elevated'", description: 'Visual container styling variant (box shadow vs border vs flat fill).' },
    { name: 'hoverable', type: 'boolean', defaultVal: 'false', description: 'Adds cursor pointer and smooth hover animation.' },
    { name: 'className', type: 'string', defaultVal: 'undefined', description: 'Custom CSS class name.' },
    { name: 'children', type: 'ReactNode', defaultVal: 'undefined', description: 'Card inner subcomponents (CardHeader, CardContent, CardFooter).' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Components / Cards
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Card Component
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Flexible content container with subcomponents for Header, Title, Description, Content, and Footer.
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Controls */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', backgroundColor: '#ffffff', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>Select Variant:</span>
            {(['elevated', 'outlined', 'flat'] as const).map((v) => (
              <Button
                key={v}
                size="sm"
                variant={variant === v ? 'primary' : 'ghost'}
                onClick={() => setVariant(v)}
              >
                {v.toUpperCase()}
              </Button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
            {/* Standard Card */}
            <Card variant={variant} hoverable>
              <CardHeader>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <CardTitle>Analytics Report</CardTitle>
                  <Badge variant="success">Active</Badge>
                </div>
                <CardDescription>Monthly traffic and user acquisition statistics.</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: '#2563eb' }}>+128.4%</div>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>Compared to previous 30 days.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="primary">Download PDF</Button>
                <Button size="sm" variant="ghost">Share</Button>
              </CardFooter>
            </Card>

            {/* Media Card */}
            <Card variant={variant} hoverable>
              <div style={{ height: '140px', backgroundColor: '#3b82f6', backgroundImage: 'linear-gradient(135deg, #4f46e5, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2.5rem' }}>
                🌄
              </div>
              <CardHeader>
                <CardTitle>Nature Showcase</CardTitle>
                <CardDescription>Explore scenic photography assets.</CardDescription>
              </CardHeader>
              <CardContent>
                High-resolution imagery for modern landing pages.
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Card Usage Code</CardTitle>
          </CardHeader>
          <CardContent>
            <CodeBlock code={sampleCode} language="tsx" />
          </CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="CardProps Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
