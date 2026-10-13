import React, { useState } from 'react';
import { PageBreadcrumb, Steps, Button, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const NavigationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [activeStep, setActiveStep] = useState(1);

  const sampleCode = `import { PageBreadcrumb, Steps } from 'ifra-ui';

export function NavigationExample() {
  return (
    <div>
      <PageBreadcrumb
        items={[
          { label: 'Cloud Overview', href: '#' },
          { label: 'Databases', href: '#' },
          { label: 'Postgres Instance' },
        ]}
      />

      <Steps
        items={[
          { title: 'Instance Type' },
          { title: 'Network Setup' },
          { title: 'Review & Launch' },
        ]}
        active={1}
      />
    </div>
  );
}`;

  const propsData = [
    { name: 'Navigation Components', type: '8 Navigation Controls', defaultVal: '-', description: 'Breadcrumb, Link, Menu, PageBreadcrumb, Pagination, Steps, TabBox, Tabs.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 5 / Navigation
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          🧭 Navigation Components (8)
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Breadcrumbs, steps wizard, pagination, links, and tab boxes.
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
            <CardHeader><CardTitle>Page Breadcrumbs</CardTitle></CardHeader>
            <CardContent>
              <PageBreadcrumb
                items={[
                  { label: 'Workspaces', href: '#' },
                  { label: 'Production Infra', href: '#' },
                  { label: 'Cluster Config' },
                ]}
              />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Progress Steps Wizard</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <Steps
                items={[
                  { title: 'Resource Tier' },
                  { title: 'VPC Networking' },
                  { title: 'Security Rules' },
                  { title: 'Confirm Launch' },
                ]}
                active={activeStep}
              />
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                <Button size="sm" variant="outline" disabled={activeStep === 0} onClick={() => setActiveStep(activeStep - 1)}>
                  Previous Step
                </Button>
                <Button size="sm" variant="primary" disabled={activeStep === 3} onClick={() => setActiveStep(activeStep + 1)}>
                  Next Step
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Navigation Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Navigation Components Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
