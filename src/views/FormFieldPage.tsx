import React, { useState } from 'react';
import { DataField, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell, Card, CardHeader, CardTitle, CardContent, Tabs, Badge } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const FormFieldPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');

  const sampleCode = `import { DataField, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell, Badge } from 'ifra-ui';

export function FormAndDataFieldExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* DataField Example */}
      <DataField label="Instance Name" value="prod-web-01" hint="Unique cloud identifier" />
      <DataField label="IP Address" value="192.168.1.104" />
      
      {/* Table Component Example */}
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>RESOURCE</TableHeaderCell>
            <TableHeaderCell>REGION</TableHeaderCell>
            <TableHeaderCell>STATUS</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell style={{ fontWeight: 600 }}>prod-k8s-master</TableCell>
            <TableCell>us-east-1</TableCell>
            <TableCell><Badge variant="success">Active</Badge></TableCell>
          </TableRow>
          <TableRow>
            <TableCell style={{ fontWeight: 600 }}>staging-redis</TableCell>
            <TableCell>us-west-2</TableCell>
            <TableCell><Badge variant="info">Pending</Badge></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}`;

  const propsData = [
    { name: 'DataField.label', type: 'string', defaultVal: '-', description: 'Field title label in uppercase caption typography.' },
    { name: 'DataField.value', type: 'ReactNode', defaultVal: '-', description: 'Formatted value or component payload.' },
    { name: 'DataField.hint', type: 'string', defaultVal: 'undefined', description: 'Subtext caption helper note.' },
    { name: 'Table', type: 'TableHTMLAttributes<HTMLTableElement>', defaultVal: '-', description: 'Responsive tabular container element.' },
    { name: 'TableHead / TableBody / TableRow', type: 'HTMLAttributes', defaultVal: '-', description: 'Semantic table structural layout subcomponents.' },
    { name: 'TableHeaderCell / TableCell', type: 'ThHTMLAttributes / TdHTMLAttributes', defaultVal: '-', description: 'Table header and data cell elements.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 6 / Form & Data Field
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          📝 Form & Data Field Components (2)
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Key-value DataField fields and tabular Table data components for admin inspect panels and summary forms.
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
            <CardHeader><CardTitle>Key-Value Data Field Summary</CardTitle></CardHeader>
            <CardContent style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <DataField label="Instance Identifier" value="i-0941ab281e89a" hint="Assigned AWS EC2 instance ID" />
              <DataField label="Internal IPv4" value="10.0.4.128" />
              <DataField label="Container Engine" value="Docker 24.0.5" />
              <DataField label="Current Status" value={<Badge variant="success">HEALTHY & RUNNING</Badge>} />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Tabular Table Component</CardTitle></CardHeader>
            <CardContent>
              <Table style={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                <TableHead>
                  <TableRow>
                    <TableHeaderCell>RESOURCE NAME</TableHeaderCell>
                    <TableHeaderCell>ENGINE / TIER</TableHeaderCell>
                    <TableHeaderCell>REGION</TableHeaderCell>
                    <TableHeaderCell>STATUS</TableHeaderCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell style={{ fontWeight: 600, color: '#0f172a' }}>prod-k8s-master-01</TableCell>
                    <TableCell>Kubernetes v1.28</TableCell>
                    <TableCell>us-east-1</TableCell>
                    <TableCell><Badge variant="success">RUNNING</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ fontWeight: 600, color: '#0f172a' }}>staging-redis-cluster</TableCell>
                    <TableCell>Redis v7.0</TableCell>
                    <TableCell>us-west-2</TableCell>
                    <TableCell><Badge variant="info">PENDING</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ fontWeight: 600, color: '#0f172a' }}>dev-sandbox-db</TableCell>
                    <TableCell>PostgreSQL 15</TableCell>
                    <TableCell>eu-central-1</TableCell>
                    <TableCell><Badge variant="error">STOPPED</Badge></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Form & Data Field Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Form & Data Field Components Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
