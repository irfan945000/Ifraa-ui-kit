import React, { useState } from 'react';
import { ScrollArea, Expand, VisuallyHidden, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const UtilityCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');

  const sampleCode = `import { ScrollArea, Expand, VisuallyHidden } from 'ifra-ui';

export function UtilityExample() {
  return (
    <div>
      <ScrollArea maxHeight="120px">
        <p>Scrollable long content block...</p>
      </ScrollArea>

      <Expand triggerLabel="View JSON Config">
        <pre>{JSON.stringify({ key: 'val' })}</pre>
      </Expand>

      <VisuallyHidden>Screen reader hidden label</VisuallyHidden>
    </div>
  );
}`;

  const propsData = [
    { name: 'ScrollArea', type: 'maxHeight: string', defaultVal: "'200px'", description: 'Custom scrollable container viewport.' },
    { name: 'Expand', type: 'triggerLabel: string, children: ReactNode', defaultVal: '-', description: 'Collapsible expandable panel widget.' },
    { name: 'VisuallyHidden', type: 'children: ReactNode', defaultVal: '-', description: 'Hides content visually while keeping accessible to screen readers.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 10 / Utility
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Utility Helpers
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          ScrollArea, Collapse, Expand, VisuallyHidden, Portal, ClickAwayListener.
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          <Card variant="elevated">
            <CardHeader><CardTitle>ScrollArea</CardTitle></CardHeader>
            <CardContent>
              <ScrollArea maxHeight="140px">
                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
                  Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta.
                  Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
                </p>
              </ScrollArea>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Expand Panel & VisuallyHidden</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Expand triggerLabel="Show Advanced Cluster Metrics">
                <div style={{ padding: '0.75rem', backgroundColor: '#f8fafc', borderRadius: '6px', fontSize: '0.8rem', color: '#334155' }}>
                  Node CPU Load: 14.2% | Memory Usage: 4.2GB / 16GB | Network I/O: 1.2MB/s
                </div>
              </Expand>

              <div>
                <VisuallyHidden>Screen reader accessible label</VisuallyHidden>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                  The VisuallyHidden helper places accessible text for screen readers without breaking UI layout.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Utility Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Utility Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
