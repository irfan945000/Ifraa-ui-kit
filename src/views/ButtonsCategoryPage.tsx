import React, { useState } from 'react';
import { Button, IconButton, ButtonGroup, ToggleButton, FloatingActionButton, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const ButtonsCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [toggleSelected, setToggleSelected] = useState(true);

  const sampleCode = `import { Button, IconButton, ButtonGroup, ToggleButton, FloatingActionButton } from 'ifra-ui';

export function ButtonsExample() {
  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Button variant="primary">Primary Button</Button>
      <IconButton icon={<span>🔍</span>} aria-label="Search" />
      <ButtonGroup>
        <Button variant="outline">Left</Button>
        <Button variant="outline">Middle</Button>
        <Button variant="outline">Right</Button>
      </ButtonGroup>
      <ToggleButton selected={true}>Toggle State</ToggleButton>
      <FloatingActionButton icon={<span>＋</span>} label="New Task" />
    </div>
  );
}`;

  const propsData = [
    { name: 'Button', type: 'variant: primary|secondary|outline|ghost|danger, size: sm|md|lg', defaultVal: "'primary'", description: 'Core action button.' },
    { name: 'IconButton', type: "icon: ReactNode, aria-label: string", defaultVal: '-', description: 'Circular icon-only button.' },
    { name: 'ButtonGroup', type: 'children: ReactNode', defaultVal: '-', description: 'Groups adjacent buttons into a connected segment.' },
    { name: 'ToggleButton', type: 'selected: boolean', defaultVal: 'false', description: 'Interactive toggle state button.' },
    { name: 'FloatingActionButton', type: 'icon: ReactNode, label?: string', defaultVal: '-', description: 'Floating action button (FAB) for primary page actions.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 3 / Buttons
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Button & Action Suite
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Button, IconButton, ButtonGroup, ToggleButton, ToggleButtonGroup, FloatingActionButton.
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
            <CardHeader><CardTitle>Standard Buttons & Variants</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>IconButton, ButtonGroup, ToggleButton & FAB</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '0.5rem' }}>IconButtons</div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <IconButton icon={<span>🔍</span>} aria-label="Search" size="sm" />
                  <IconButton icon={<span>⚙️</span>} aria-label="Settings" size="md" variant="secondary" />
                  <IconButton icon={<span>🔔</span>} aria-label="Notifications" size="lg" variant="outline" />
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '0.5rem' }}>ButtonGroup</div>
                <ButtonGroup>
                  <Button variant="outline" size="sm">Day</Button>
                  <Button variant="outline" size="sm">Week</Button>
                  <Button variant="outline" size="sm">Month</Button>
                </ButtonGroup>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '0.5rem' }}>ToggleButton</div>
                <ToggleButton selected={toggleSelected} onClick={() => setToggleSelected(!toggleSelected)}>
                  {toggleSelected ? '★ Favorited' : '☆ Favorite'}
                </ToggleButton>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '0.5rem' }}>Floating Action Button (FAB)</div>
                <FloatingActionButton icon={<span>＋</span>} label="Create Item" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Buttons Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Button Family Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
