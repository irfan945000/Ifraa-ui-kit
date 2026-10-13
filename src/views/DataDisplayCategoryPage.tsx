import React, { useState } from 'react';
import { Stat, Chip, Tag, Accordion, EmptyState, Avatar, Badge, Card, CardHeader, CardTitle, CardContent, Button, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const DataDisplayCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');

  const sampleCode = `import { Stat, Chip, Tag, Accordion, EmptyState, Avatar, Badge } from 'ifra-ui';

export function DataDisplayExample() {
  return (
    <div>
      <Stat label="Total Users" value="24,590" change="+14.2%" isPositive={true} />
      <Chip label="React 19" onDelete={() => {}} />
      <Tag bg="#e0e7ff" color="#3730a3">v1.0.0</Tag>
      <Accordion title="FAQ Item 1">Accordion details</Accordion>
      <EmptyState title="No Records Found" />
    </div>
  );
}`;

  const propsData = [
    { name: 'Stat', type: 'label, value, change, isPositive', defaultVal: '-', description: 'KPI stat metric card.' },
    { name: 'Chip', type: 'label, onDelete?, icon?', defaultVal: '-', description: 'Pill chip with optional delete trigger.' },
    { name: 'Tag', type: 'color, bg', defaultVal: '-', description: 'Status tag element.' },
    { name: 'Accordion', type: 'title, children', defaultVal: '-', description: 'Collapsible accordion item.' },
    { name: 'EmptyState', type: 'title, description, action', defaultVal: '-', description: 'Placeholder empty state card.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 8 / Data Display
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Data Display Components
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Table, DataTable, Card, Avatar, Badge, Chip, Tag, Accordion, Stat, EmptyState.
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
          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <Stat label="Total Revenue" value="$128,450" change="+18.4%" isPositive={true} />
            <Stat label="Active Subscribers" value="4,210" change="+8.1%" isPositive={true} />
            <Stat label="Error Rate" value="0.04%" change="-0.02%" isPositive={true} />
          </div>

          <Card variant="elevated">
            <CardHeader><CardTitle>Chips, Tags & Badges</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <Chip label="React.js" onDelete={() => {}} />
              <Chip label="TypeScript" onDelete={() => {}} />
              <Tag bg="#dcfce7" color="#15803d">PROD READY</Tag>
              <Badge variant="primary">Primary Badge</Badge>
              <Avatar name="Sarah Connor" status="online" />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Accordion & Empty State</CardTitle></CardHeader>
            <CardContent>
              <Accordion title="What is IfraUI?">
                IfraUI is a modern, enterprise React design system built with Vite, TypeScript, and Emotion.
              </Accordion>
              <Accordion title="How do I install dependencies?">
                Run npm install ifra-ui in your React project directory.
              </Accordion>

              <div style={{ marginTop: '1.5rem' }}>
                <EmptyState
                  title="No Recent Activity Logs"
                  description="Activity logs will appear here once cloud events are triggered."
                  action={<Button size="sm" variant="primary">Refresh Logs</Button>}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Data Display Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Data Display Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
