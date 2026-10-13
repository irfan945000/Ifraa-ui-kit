import React, { useState } from 'react';
import { Tabs, Breadcrumbs, Dropdown, Stepper, Button, Card, CardHeader, CardTitle, CardContent } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const NavigationCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [currentStep, setCurrentStep] = useState(1);

  const sampleCode = `import { Tabs, Breadcrumbs, Dropdown, Stepper } from 'ifra-ui';

export function NavigationExample() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />
      <Tabs tabs={[{ id: 't1', label: 'Tab 1' }]} activeTab="t1" onTabChange={() => {}} />
      <Dropdown trigger={<button>Menu</button>} items={[{ label: 'Profile' }, { label: 'Logout' }]} />
      <Stepper steps={['Step 1', 'Step 2', 'Step 3']} currentStep={1} />
    </div>
  );
}`;

  const propsData = [
    { name: 'Tabs', type: 'tabs: TabItem[], activeTab: string, onTabChange', defaultVal: '-', description: 'Tabbed navigation bar.' },
    { name: 'Breadcrumbs', type: 'items: BreadcrumbItem[]', defaultVal: '-', description: 'Hierarchy breadcrumb link path.' },
    { name: 'Dropdown', type: 'trigger: ReactNode, items: { label, onClick }[]', defaultVal: '-', description: 'Contextual popover menu.' },
    { name: 'Stepper', type: 'steps: string[], currentStep: number', defaultVal: '-', description: 'Multi-step wizard progress indicator.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 6 / Navigation
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Navigation Controls
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Tabs, Breadcrumbs, Pagination, Menu, Dropdown, Stepper, BottomNavigation.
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
            <CardHeader><CardTitle>Breadcrumbs & Dropdown</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Breadcrumbs
                items={[
                  { label: 'Dashboard', href: '#' },
                  { label: 'Cluster Nodes', href: '#' },
                  { label: 'Node Details' },
                ]}
              />

              <Dropdown
                trigger={<Button size="sm" variant="outline">Options Menu ▾</Button>}
                items={[
                  { label: '⚙️ Configure Node', onClick: () => alert('Config clicked') },
                  { label: '🔄 Restart Service', onClick: () => alert('Restart clicked') },
                  { label: '🗑️ Terminate Instance', onClick: () => alert('Terminate clicked') },
                ]}
              />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Multi-step Stepper</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <Stepper steps={['Select Plan', 'Account Details', 'Payment Method', 'Confirmation']} currentStep={currentStep} />
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                <Button size="sm" variant="outline" disabled={currentStep === 0} onClick={() => setCurrentStep(currentStep - 1)}>
                  Previous Step
                </Button>
                <Button size="sm" variant="primary" disabled={currentStep === 3} onClick={() => setCurrentStep(currentStep + 1)}>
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
            <PropsTable title="Navigation Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
