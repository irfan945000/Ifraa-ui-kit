import React, { useState } from 'react';
import {
  AppLogo, AvailabilityZone, CopyClipboard, CronDisplay, DBIcon,
  DatabaseCard, KubernetesDistributionPlatformIcon, OSIcon,
  LogsTerminal, MonitoringCard, NetworkCard, ResourceName, UnitFilter,
  Tabs, Card, CardHeader, CardTitle, CardContent
} from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const DataDisplayPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [selectedUnit, setSelectedUnit] = useState('GB');

  const sampleCode = `import { AppLogo, AvailabilityZone, CopyClipboard, DBIcon, DataChip, LogsTerminal, StatusChip } from 'ifra-ui';

export function DataDisplayExample() {
  return (
    <div>
      <AppLogo size={36} />
      <AvailabilityZone zone="us-east-1a" status="active" />
      <CopyClipboard text="curl https://api.ifraui.com/v1" />
      <DBIcon type="postgres" />
      <LogsTerminal logs={['[INFO] Server started on port 8080']} />
    </div>
  );
}`;

  const propsData = [
    { name: 'Data Display Components', type: '57 Specialized UI Components', defaultVal: '-', description: 'Accordion, AppLogo, AvailabilityZone, Avatar, Badge, Card, CardViewWrapper, Carousel, Charts, Chip, Collapse, CopyClipboard, CronDisplay, DBIcon, DataChip, DataChipList, DataList, DatabaseCard, DateDisplay, Descriptions, Dot, EmptyData, FlavorCard, GridViewWrapper, HoverCard, ImageCard, KeyValuePair, KubernetesDistributionPlatformIcon, Label, LabelBox, List, LogsTerminal, MonitoringCard, NetworkCard, OSIcon, ProductPricingChip, Progress, ResourceCardWrapper, ResourceDetailCard, ResourceLabelList, ResourceName, ResourceNavList, ResourceStatusHoverCard, RoleDisplay, SchedulerCalendar, Segmented, SelectableCard, SimpleMultiChipSelect, Specification, StatusChip, Tag, TagBox, TagList, TextWrapper, Tooltip, Typography, UnitFilter.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 1 / Data Display
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          📊 Data Display Components (57)
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Cloud and admin data display widgets, resource status chips, metrics, logs, and database icons.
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
            <CardHeader><CardTitle>Cloud & Infrastructure Identifiers</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <AppLogo size={36} />
              <AvailabilityZone zone="us-east-1a" status="active" />
              <AvailabilityZone zone="us-west-2b" status="degraded" />
              <CopyClipboard text="ami-0941ab281e" />
              <CronDisplay expression="0 0 * * *" humanText="Daily at midnight" />
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <DBIcon type="postgres" />
                <DBIcon type="mysql" />
                <DBIcon type="redis" />
              </div>
              <KubernetesDistributionPlatformIcon />
              <OSIcon os="ubuntu" />
              <OSIcon os="alpine" />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Status Chips & Resource Cards</CardTitle></CardHeader>
            <CardContent style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              <DatabaseCard name="prod-db-primary" engine="PostgreSQL 15" status="HEALTHY" />
              <NetworkCard vpc="vpc-prod-01" cidr="10.0.0.0/16" />
              <MonitoringCard title="CPU Utilization" metric="42.8%" status="ok" />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Logs Terminal & Units</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <ResourceName name="k8s-pod-worker-89a" type="Deployment" />
                <UnitFilter units={['MB', 'GB', 'TB']} selected={selectedUnit} onSelect={setSelectedUnit} />
              </div>
              <LogsTerminal
                logs={[
                  '[2026-08-13 22:50:12] INFO  Init container pod completed successfully',
                  '[2026-08-13 22:50:14] INFO  Listening on http://0.0.0.0:8080',
                  '[2026-08-13 22:50:18] DEBUG Health check ping: status 200 OK',
                ]}
              />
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
            <PropsTable title="Data Display Components Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
