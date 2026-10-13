import React, { useState } from 'react';
import { DataGrid, FilterBar, JSONViewer, StatusBadge, CommandPalette, Button, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const EnterpriseCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [showCmd, setShowCmd] = useState(false);

  const gridColumns = [
    { key: 'id', title: 'INSTANCE ID' },
    { key: 'name', title: 'RESOURCE NAME' },
    { key: 'region', title: 'REGION' },
    { key: 'status', title: 'STATUS' },
  ];

  const gridData = [
    { id: 'i-0941ab', name: 'prod-k8s-master-01', region: 'us-east-1', status: <StatusBadge status="running" /> },
    { id: 'i-0872ef', name: 'staging-redis-cluster', region: 'us-west-2', status: <StatusBadge status="running" /> },
    { id: 'i-0129cd', name: 'dev-sandbox-worker', region: 'eu-central-1', status: <StatusBadge status="stopped" /> },
  ];

  const sampleCode = `import { DataGrid, FilterBar, JSONViewer, StatusBadge, CommandPalette } from 'ifra-ui';

export function CloudAdminExample() {
  return (
    <div>
      <FilterBar onSearch={(q) => console.log(q)} />
      
      <DataGrid
        columns={[
          { key: 'id', title: 'ID' },
          { key: 'name', title: 'Name' },
          { key: 'status', title: 'Status' }
        ]}
        data={[
          { id: 'i-100', name: 'prod-server', status: <StatusBadge status="running" /> }
        ]}
      />

      <JSONViewer data={{ env: 'production', replicaCount: 3 }} />
      <CommandPalette isOpen={true} onClose={() => {}} />
    </div>
  );
}`;

  const propsData = [
    { name: 'DataGrid', type: 'columns: DataGridColumn[], data: any[]', defaultVal: '-', description: 'Enterprise tabular data grid.' },
    { name: 'FilterBar', type: 'onSearch: (query: string) => void', defaultVal: '-', description: 'Search and filter toolbar for admin views.' },
    { name: 'JSONViewer', type: 'data: object', defaultVal: '-', description: 'Syntax highlighted JSON inspector.' },
    { name: 'StatusBadge', type: "status: 'running' | 'stopped' | 'failed' | 'pending'", defaultVal: '-', description: 'Cloud resource status badge indicator.' },
    { name: 'CommandPalette', type: 'isOpen: boolean, onClose: () => void', defaultVal: '-', description: 'Global command palette modal (Cmd + K).' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 11 / Enterprise Components
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Cloud & Admin Suite
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          DataGrid, FilterBar, SearchInput, StatusBadge, JSONViewer, CommandPalette, ConfirmDeleteDialog, PermissionGate.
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
            <CardHeader><CardTitle>FilterBar & DataGrid</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <FilterBar />
              <DataGrid columns={gridColumns} data={gridData} />
            </CardContent>
          </Card>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
            <Card variant="elevated">
              <CardHeader><CardTitle>JSON Viewer Inspector</CardTitle></CardHeader>
              <CardContent>
                <JSONViewer
                  data={{
                    clusterName: 'prod-us-east-cluster',
                    version: 'v1.28.4',
                    nodes: 12,
                    autoscale: true,
                    region: 'us-east-1',
                  }}
                />
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader><CardTitle>Command Palette (Cmd + K)</CardTitle></CardHeader>
              <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                  Interactive command palette for fast keyboard actions across admin dashboards.
                </p>
                <Button variant="primary" onClick={() => setShowCmd(true)}>Launch Command Palette ⚡</Button>
                <CommandPalette isOpen={showCmd} onClose={() => setShowCmd(false)} />
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Enterprise Components Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Enterprise Components Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
