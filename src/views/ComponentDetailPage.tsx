import React, { useState } from 'react';
import {
  Accordion, AppLogo, AvailabilityZone, Avatar, Badge, Card, Carousel,
  Chip, Collapse, CopyClipboard, CronDisplay, DBIcon, DataChip,
  DatabaseCard, DateDisplay, KeyValuePair, KubernetesDistributionPlatformIcon,
  LogsTerminal, MonitoringCard, NetworkCard, OSIcon, ResourceName, StatusChip, Tag, Tooltip, UnitFilter,
  ActionButton, ActionMenu, SearchBar, Count, MultiSelect, Button, Checkbox, Radio, Slider, Switch, TextField,
  DangerConfirmDialog, PopConfirm, LoadingScreen, Alert, Spinner, Dialog, Drawer, Skeleton,
  FormPageHeader, ProjectSwitcher, RegionSelector, FormSummaryPanel, Flex, Grid, Divider,
  PageBreadcrumb, Steps, Dropdown, DataField, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell,
  Tabs, CardHeader, CardTitle, CardContent, Heading
} from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export interface ComponentDetailPageProps {
  componentName: string;
  categoryName: string;
}

export const ComponentDetailPage: React.FC<ComponentDetailPageProps> = ({
  componentName,
  categoryName,
}) => {
  const [activeTab, setActiveTab] = useState('preview');
  const [unit, setUnit] = useState('GB');
  const [countVal, setCountVal] = useState(5);
  const [isDangerOpen, setIsDangerOpen] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [project, setProject] = useState('Production Core');
  const [region, setRegion] = useState('us-east-1');
  const [switchChecked, setSwitchChecked] = useState(true);
  const [radioVal, setRadioVal] = useState('option1');
  const [sliderVal, setSliderVal] = useState(65);

  const getSampleCode = () => {
    switch (componentName) {
      case 'DataField':
        return `import { DataField, Badge } from 'ifra-ui';\n\nexport const DataFieldExample = () => (\n  <DataField label="IP Address" value="10.0.1.42" hint="Primary IPv4 address" />\n);`;
      case 'Table':
        return `import { Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell, Badge } from 'ifra-ui';\n\nexport const TableExample = () => (\n  <Table>\n    <TableHead>\n      <TableRow>\n        <TableHeaderCell>NAME</TableHeaderCell>\n        <TableHeaderCell>STATUS</TableHeaderCell>\n      </TableRow>\n    </TableHead>\n    <TableBody>\n      <TableRow>\n        <TableCell>prod-node</TableCell>\n        <TableCell><Badge variant="success">Active</Badge></TableCell>\n      </TableRow>\n    </TableBody>\n  </Table>\n);`;
      default:
        return `import { ${componentName} } from 'ifra-ui';\n\nexport const ${componentName}Example = () => {\n  return (\n    <${componentName} />\n  );\n};`;
    }
  };

  const getPropsList = () => {
    if (componentName === 'Table') {
      return [
        { name: 'children', type: 'ReactNode', defaultVal: '-', description: 'TableHead and TableBody element tree.' },
        { name: 'className', type: 'string', defaultVal: 'undefined', description: 'Custom CSS class name.' },
        { name: 'style', type: 'CSSProperties', defaultVal: 'undefined', description: 'Inline CSS style overrides.' },
      ];
    }
    if (componentName === 'DataField') {
      return [
        { name: 'label', type: 'string', defaultVal: '-', description: 'Field caption title in uppercase typography.' },
        { name: 'value', type: 'ReactNode', defaultVal: '-', description: 'Formatted value or component payload.' },
        { name: 'hint', type: 'string', defaultVal: 'undefined', description: 'Subtext caption helper note.' },
      ];
    }
    return [
      { name: 'variant', type: 'string', defaultVal: "'primary'", description: `Visual variant style for ${componentName}.` },
      { name: 'disabled', type: 'boolean', defaultVal: 'false', description: 'Disables interactive state.' },
      { name: 'className', type: 'string', defaultVal: 'undefined', description: 'Custom CSS class overrides.' },
      { name: 'style', type: 'CSSProperties', defaultVal: 'undefined', description: 'Inline CSS style object.' },
      { name: 'children', type: 'ReactNode', defaultVal: 'undefined', description: 'Child element contents.' },
    ];
  };

  const renderComponentPreview = () => {
    switch (componentName) {
      // DATA DISPLAY (57)
      case 'Accordion':
        return <Accordion title="What is IfraUI?">IfraUI is an enterprise React design system with 138 components.</Accordion>;
      case 'AppLogo':
        return <AppLogo size={48} />;
      case 'AvailabilityZone':
        return (
          <div style={{ display: 'flex', gap: '1rem' }}>
            <AvailabilityZone zone="us-east-1a" status="active" />
            <AvailabilityZone zone="us-west-2b" status="degraded" />
          </div>
        );
      case 'Avatar':
        return (
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Avatar name="Irfan Khan" size="md" status="online" />
            <Avatar name="Sarah Chen" size="lg" status="busy" />
          </div>
        );
      case 'Badge':
        return (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Badge variant="success">HEALTHY</Badge>
            <Badge variant="warning">WARNING</Badge>
            <Badge variant="error">FAILED</Badge>
            <Badge variant="info">DEPOSIT</Badge>
          </div>
        );
      case 'Card':
      case 'CardViewWrapper':
      case 'ResourceCardWrapper':
      case 'ResourceDetailCard':
      case 'SelectableCard':
      case 'DatabaseCard':
      case 'FlavorCard':
      case 'ImageCard':
        return <DatabaseCard name="prod-postgres-main" engine="PostgreSQL 15.2" status="HEALTHY" />;
      case 'Carousel':
        return (
          <Carousel
            items={[
              'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500&auto=format&fit=crop&q=80',
            ]}
          />
        );
      case 'Charts':
      case 'MonitoringCard':
        return <MonitoringCard title="CPU Utilization" metric="42.8%" status="ok" />;
      case 'Chip':
      case 'DataChip':
      case 'StatusChip':
      case 'Tag':
      case 'TagBox':
      case 'TagList':
      case 'DataChipList':
      case 'ProductPricingChip':
        return (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <DataChip label="Region" value="US East" />
            <StatusChip status="active" />
            <Chip label="v2.4.0" />
            <Tag color="#326ce5">Kubernetes</Tag>
          </div>
        );
      case 'Collapse':
        return (
          <Collapse isExpanded={true}>
            <p style={{ margin: 0, padding: '0.5rem', background: '#f8fafc', fontSize: '0.85rem' }}>Expanded metadata panel details.</p>
          </Collapse>
        );
      case 'CopyClipboard':
        return <CopyClipboard text="ssh admin@10.0.4.128 -i id_rsa" />;
      case 'CronDisplay':
        return <CronDisplay expression="0 0 * * *" humanText="Every day at 12:00 AM" />;
      case 'DBIcon':
        return (
          <div style={{ display: 'flex', gap: '1.25rem', fontSize: '1.75rem' }}>
            <DBIcon type="postgres" />
            <DBIcon type="mysql" />
            <DBIcon type="mongodb" />
            <DBIcon type="redis" />
          </div>
        );
      case 'DateDisplay':
      case 'SchedulerCalendar':
        return <DateDisplay date="August 13, 2026 23:05 UTC" />;
      case 'KeyValuePair':
      case 'Descriptions':
      case 'Specification':
        return (
          <div style={{ maxWidth: '360px' }}>
            <KeyValuePair label="Node Memory" value="32 GB ECC DDR5" />
            <KeyValuePair label="Storage Tier" value="2TB NVMe SSD" />
          </div>
        );
      case 'KubernetesDistributionPlatformIcon':
        return <KubernetesDistributionPlatformIcon />;
      case 'LogsTerminal':
        return (
          <LogsTerminal
            logs={[
              '[2026-08-13 23:00:01] INFO  Container started successfully',
              '[2026-08-13 23:00:04] INFO  Listening on http://0.0.0.0:8080',
              '[2026-08-13 23:00:10] DEBUG Health check ping: 200 OK',
            ]}
          />
        );
      case 'NetworkCard':
        return <NetworkCard vpc="vpc-prod-main" cidr="10.0.0.0/16" />;
      case 'OSIcon':
        return (
          <div style={{ display: 'flex', gap: '1rem' }}>
            <OSIcon os="ubuntu" />
            <OSIcon os="debian" />
            <OSIcon os="alpine" />
          </div>
        );
      case 'ResourceName':
      case 'RoleDisplay':
      case 'ResourceStatusHoverCard':
        return <ResourceName name="k8s-worker-node-01" type="Node" />;
      case 'Tooltip':
      case 'HoverCard':
        return (
          <Tooltip content="Instance ID: i-0941ab281e">
            <Button size="sm" variant="outline">Hover over me ℹ️</Button>
          </Tooltip>
        );
      case 'Typography':
      case 'TextWrapper':
      case 'Label':
      case 'LabelBox':
        return (
          <Heading level={3}>
            Enterprise Typography Heading
          </Heading>
        );
      case 'UnitFilter':
      case 'Segmented':
        return <UnitFilter units={['MB', 'GB', 'TB']} selected={unit} onSelect={setUnit} />;

      // INPUTS (32)
      case 'ActionButton':
      case 'LoadingButton':
      case 'UploadButton':
      case 'Button':
        return (
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <ActionButton label="Deploy Node" icon={<span>🚀</span>} />
            <Button variant="outline" size="sm">Cancel</Button>
            <Button variant="danger" size="sm">Delete</Button>
          </div>
        );
      case 'ActionMenu':
        return (
          <ActionMenu
            actions={[
              { label: '⚙️ Configure', onClick: () => alert('Configure') },
              { label: '🔄 Restart', onClick: () => alert('Restart') },
            ]}
          />
        );
      case 'SearchBar':
      case 'Input':
      case 'TextField':
      case 'ValidatedInput':
        return <SearchBar placeholder="Search instance ID or name..." />;
      case 'Checkbox':
      case 'CheckboxButton':
      case 'CheckboxInput':
        return <Checkbox label="Enable automatic SSL certificates" defaultChecked />;
      case 'Count':
      case 'SimpleCount':
        return <Count count={countVal} onChange={setCountVal} />;
      case 'DatePicker':
      case 'DateRangePicker':
      case 'DateTimePickerPanel':
        return <TextField label="Deployment Date" type="date" defaultValue="2026-08-13" />;
      case 'MultiSelect':
      case 'AsyncSelect':
      case 'ControlledSelect':
      case 'Select':
      case 'MultiChipSelect':
      case 'SimpleMultiChipSelect':
        return (
          <MultiSelect
            options={['US-East (Virginia)', 'US-West (Oregon)', 'EU-West (Frankfurt)']}
            selected={['US-East (Virginia)']}
            onChange={() => {}}
          />
        );
      case 'Radio':
      case 'RadioGroup':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Radio label="High Availability (Multi-AZ)" name="ha" value="option1" checked={radioVal === 'option1'} onChange={() => setRadioVal('option1')} />
            <Radio label="Single Availability Zone" name="ha" value="option2" checked={radioVal === 'option2'} onChange={() => setRadioVal('option2')} />
          </div>
        );
      case 'Slider':
        return (
          <div style={{ maxWidth: '300px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
              Allocated RAM ({sliderVal} GB)
            </label>
            <Slider value={sliderVal} onChange={(e: any) => setSliderVal(Number(e.target.value))} />
          </div>
        );
      case 'Switch':
      case 'Toggle':
      case 'MultiToggleSwitch':
        return <Switch label="Production Maintenance Window" checked={switchChecked} onChange={(e) => setSwitchChecked(e.target.checked)} />;

      // FEEDBACK (21)
      case 'Alert':
      case 'SnackbarAlert':
      case 'Notification':
      case 'Toast':
      case 'Snackbar':
        return <Alert severity="success">Success: Pod restarted cleanly with exit code 0.</Alert>;
      case 'DangerConfirmDialog':
      case 'ConfirmModal':
        return (
          <div>
            <Button variant="danger" size="sm" onClick={() => setIsDangerOpen(true)}>Trigger Danger Dialog</Button>
            <DangerConfirmDialog
              isOpen={isDangerOpen}
              title="Delete Production Node"
              message="Are you sure you want to delete this node instance?"
              onConfirm={() => { alert('Deleted'); setIsDangerOpen(false); }}
              onCancel={() => setIsDangerOpen(false)}
            />
          </div>
        );
      case 'PopConfirm':
        return (
          <PopConfirm title="Reboot instance?" onConfirm={() => alert('Rebooting')}>
            <Button size="sm" variant="outline">Reboot Server</Button>
          </PopConfirm>
        );
      case 'LoadingScreen':
      case 'LottieLoader':
      case 'Loadable':
      case 'Loader':
        return <LoadingScreen message="Syncing Kubernetes Cluster State..." />;
      case 'Spinner':
        return <Spinner size={32} color="#6366f1" />;
      case 'Skeleton':
        return <Skeleton width="100%" height="80px" borderRadius="8px" />;
      case 'Dialog':
      case 'Modal':
      case 'ModalBox':
        return (
          <div>
            <Button size="sm" variant="primary" onClick={() => setIsDialogOpen(true)}>Open Modal Dialog</Button>
            <Dialog isOpen={isDialogOpen} title="Cluster Settings" onClose={() => setIsDialogOpen(false)}>
              <p>Configure VPC endpoints and security groups.</p>
            </Dialog>
          </div>
        );
      case 'Drawer':
        return (
          <div>
            <Button size="sm" variant="outline" onClick={() => setIsDrawerOpen(true)}>Open Slide Drawer</Button>
            <Drawer isOpen={isDrawerOpen} title="Node Inspector" onClose={() => setIsDrawerOpen(false)}>
              <p>Detailed node diagnostics and metrics.</p>
            </Drawer>
          </div>
        );

      // LAYOUT (19)
      case 'FormPageHeader':
        return <FormPageHeader title="Configure Database Replica" description="Set up primary and read replicas." onBack={() => {}} />;
      case 'ProjectSwitcher':
        return <ProjectSwitcher projects={['Production Core', 'Staging App', 'Analytics Pipeline']} active={project} onSelect={setProject} />;
      case 'RegionSelector':
        return <RegionSelector regions={['us-east-1', 'us-west-2', 'eu-central-1']} active={region} onSelect={setRegion} />;
      case 'FormSummaryPanel':
        return <FormSummaryPanel items={[{ label: 'Tier', value: 'Enterprise' }, { label: 'Region', value: region }]} />;
      case 'Space':
      case 'Flex':
        return (
          <Flex justify="space-between" align="center">
            <Button size="sm" variant="primary">Primary Flex Item</Button>
            <Button size="sm" variant="outline">Secondary Flex Item</Button>
          </Flex>
        );
      case 'Grid':
        return (
          <Grid columns={3} gap="1rem">
            <div style={{ background: '#e0e7ff', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>Grid Item 1</div>
            <div style={{ background: '#e0e7ff', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>Grid Item 2</div>
            <div style={{ background: '#e0e7ff', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>Grid Item 3</div>
          </Grid>
        );
      case 'Divider':
      case 'Separator':
        return <Divider orientation="horizontal" style={{ margin: '1rem 0' }} />;

      // NAVIGATION (8)
      case 'PageBreadcrumb':
      case 'Breadcrumb':
        return <PageBreadcrumb items={[{ label: 'Home', href: '#' }, { label: 'Clusters', href: '#' }, { label: 'Node-01' }]} />;
      case 'Steps':
        return <Steps items={[{ title: 'Plan' }, { title: 'Configure' }, { title: 'Review' }]} active={1} />;
      case 'Tabs':
      case 'TabBox':
        return (
          <Tabs
            tabs={[{ id: 't1', label: 'Tab 1' }, { id: 't2', label: 'Tab 2' }]}
            activeTab="t1"
            onTabChange={() => {}}
          />
        );
      case 'Dropdown':
      case 'Menu':
        return (
          <Dropdown
            trigger={<Button size="sm" variant="outline">Options Menu ▾</Button>}
            items={[{ label: 'Export Config', onClick: () => {} }, { label: 'Purge Cache', onClick: () => {} }]}
          />
        );

      // FORM / DATA FIELD (2)
      case 'Table':
        return (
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
            </TableBody>
          </Table>
        );
      case 'DataField':
      default:
        return <DataField label="IP Address" value="10.0.1.42" hint="Primary IPv4 address assigned to host" />;
    }
  };

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          {categoryName} / {componentName}
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          {componentName} Component
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Interactive UI component reference and live preview playground for <strong>{componentName}</strong>.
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
        <Card variant="elevated">
          <CardHeader><CardTitle>Live Preview Playground</CardTitle></CardHeader>
          <CardContent style={{ padding: '2rem 1.5rem' }}>
            {renderComponentPreview()}
          </CardContent>
        </Card>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Usage Code Snippet</CardTitle></CardHeader>
          <CardContent>
            <CodeBlock code={getSampleCode()} language="tsx" />
          </CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title={`${componentName} Props Reference`} propsList={getPropsList()} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
