import React, { useState } from 'react';
import { FormPageHeader, ProjectSwitcher, RegionSelector, FormSummaryPanel, Space, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const LayoutPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [activeProject, setActiveProject] = useState('Acme Cloud App');
  const [activeRegion, setActiveRegion] = useState('us-east-1');

  const sampleCode = `import { FormPageHeader, ProjectSwitcher, RegionSelector, FormSummaryPanel, Space } from 'ifra-ui';

export function LayoutExample() {
  return (
    <div>
      <FormPageHeader title="Create Cloud Database" description="Configure high availability replicas." />
      
      <Space size="md">
        <ProjectSwitcher projects={['Project A', 'Project B']} active="Project A" onSelect={() => {}} />
        <RegionSelector regions={['us-east-1', 'eu-west-1']} active="us-east-1" onSelect={() => {}} />
      </Space>

      <FormSummaryPanel
        items={[
          { label: 'Engine', value: 'PostgreSQL 15' },
          { label: 'Memory', value: '16GB RAM' },
        ]}
      />
    </div>
  );
}`;

  const propsData = [
    { name: 'Layout Components', type: '19 Layout Containers', defaultVal: '-', description: 'DashboardLayout, DetailLayout, DetailPageWrapper, Divider, Flex, FormCard, FormContainer, FormLayout, FormPageHeader, FormSummaryPanel, Grid, NotificationPopover, PageLayout, ProjectSwitcher, RegionSelector, Separator, Sidebar, Space, TopBar.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 4 / Layout
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          📐 Admin Layout Components (19)
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Form page headers, project switchers, region selectors, and summary panels.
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
            <CardHeader><CardTitle>Form Header & Context Selectors</CardTitle></CardHeader>
            <CardContent>
              <FormPageHeader
                title="Create Redis Memory Cache"
                description="Configure cluster nodes and eviction policies."
                onBack={() => alert('Back clicked')}
              />

              <Space size="md">
                <ProjectSwitcher
                  projects={['Acme Cloud App', 'Fintech Platform', 'AI Analytics Core']}
                  active={activeProject}
                  onSelect={setActiveProject}
                />
                <RegionSelector
                  regions={['us-east-1 (N. Virginia)', 'us-west-2 (Oregon)', 'eu-central-1 (Frankfurt)']}
                  active={activeRegion}
                  onSelect={setActiveRegion}
                />
              </Space>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Form Configuration Summary Panel</CardTitle></CardHeader>
            <CardContent>
              <FormSummaryPanel
                items={[
                  { label: 'Cluster Tier', value: 'Production Enterprise (HA)' },
                  { label: 'Selected Region', value: activeRegion },
                  { label: 'Active Workspace', value: activeProject },
                  { label: 'Monthly Estimate', value: '$240.00 / month' },
                ]}
              />
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Layout Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Layout Components Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
