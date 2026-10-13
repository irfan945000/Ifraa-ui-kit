import React, { useState } from 'react';
import { Button, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const ButtonsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [isLoading, setIsLoading] = useState(false);
  const [buttonVariant, setButtonVariant] = useState<'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'>('primary');
  const [buttonSize, setButtonSize] = useState<'sm' | 'md' | 'lg'>('md');

  const sampleCode = `import { Button } from 'ifra-ui';

export function Example() {
  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Button variant="primary">Primary Button</Button>
      <Button variant="secondary">Secondary Button</Button>
      <Button variant="outline">Outline Button</Button>
      <Button variant="danger" isLoading={false}>
        Delete Item
      </Button>
    </div>
  );
}`;

  const propsData = [
    { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'", defaultVal: "'primary'", description: 'Defines the visual style variant of the button.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Controls the size and padding of the button.' },
    { name: 'isLoading', type: 'boolean', defaultVal: 'false', description: 'Shows a spinning loading state and disables user interaction.' },
    { name: 'fullWidth', type: 'boolean', defaultVal: 'false', description: 'Expands the button width to 100% of its parent container.' },
    { name: 'leftIcon', type: 'ReactNode', defaultVal: 'undefined', description: 'Icon element rendered before the button text.' },
    { name: 'rightIcon', type: 'ReactNode', defaultVal: 'undefined', description: 'Icon element rendered after the button text.' },
    { name: 'disabled', type: 'boolean', defaultVal: 'false', description: 'Disables user interactions and applies opacity reduction.' },
    { name: 'onClick', type: '(event: MouseEvent) => void', defaultVal: 'undefined', description: 'Click event handler callback function.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Components / Buttons
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Button Component
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Interactive button component supporting multiple variants, sizes, icon slots, and async loading states.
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
            <CardHeader>
              <CardTitle>Interactive Button Playground</CardTitle>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px' }}>
                <Button variant={buttonVariant} size={buttonSize} isLoading={isLoading}>
                  Sample Button
                </Button>
                <Button variant={buttonVariant} size={buttonSize} leftIcon={<span>🚀</span>}>
                  Icon Left
                </Button>
                <Button variant={buttonVariant} size={buttonSize} rightIcon={<span>→</span>}>
                  Icon Right
                </Button>
              </div>

              {/* Controls */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.4rem' }}>Variant</label>
                  <select
                    value={buttonVariant}
                    onChange={(e) => setButtonVariant(e.target.value as any)}
                    style={{ width: '100%', padding: '0.4rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="primary">Primary</option>
                    <option value="secondary">Secondary</option>
                    <option value="outline">Outline</option>
                    <option value="ghost">Ghost</option>
                    <option value="danger">Danger</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.4rem' }}>Size</label>
                  <select
                    value={buttonSize}
                    onChange={(e) => setButtonSize(e.target.value as any)}
                    style={{ width: '100%', padding: '0.4rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="sm">Small (sm)</option>
                    <option value="md">Medium (md)</option>
                    <option value="lg">Large (lg)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.4rem' }}>State Toggle</label>
                  <Button
                    size="sm"
                    variant={isLoading ? 'danger' : 'outline'}
                    onClick={() => setIsLoading(!isLoading)}
                  >
                    {isLoading ? 'Stop Loading' : 'Simulate Loading'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Usage Code Snippet</CardTitle>
          </CardHeader>
          <CardContent>
            <CodeBlock code={sampleCode} language="tsx" />
          </CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="ButtonProps Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
