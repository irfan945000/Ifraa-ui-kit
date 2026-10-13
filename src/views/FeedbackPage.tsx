import React, { useState } from 'react';
import { DangerConfirmDialog, PopConfirm, LoadingScreen, Alert, Button, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const FeedbackPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [isDangerOpen, setIsDangerOpen] = useState(false);

  const sampleCode = `import { Alert, DangerConfirmDialog, PopConfirm, LoadingScreen } from 'ifra-ui';

export function FeedbackExample() {
  return (
    <div>
      <Alert severity="success">Service restored!</Alert>
      
      <PopConfirm title="Reboot server now?" onConfirm={() => console.log('Rebooting')}>
        <button>Reboot Server</button>
      </PopConfirm>

      <DangerConfirmDialog
        isOpen={true}
        title="Destroy Cluster"
        message="Permanently delete cluster database?"
        onConfirm={() => {}}
        onCancel={() => {}}
      />
    </div>
  );
}`;

  const propsData = [
    { name: 'Feedback Components', type: '21 Notification & Loader Components', defaultVal: '-', description: 'Alert, ConfirmModal, DangerConfirmDialog, Dialog, Drawer, ErrorBoundary, Loadable, Loader, LoadingScreen, LottieLoader, Modal, ModalBox, NotFoundScreen, Notification, PopConfirm, Popover, Skeleton, Snackbar, SnackbarAlert, Spinner, Toast.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 3 / Feedback
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          💬 Feedback & Confirmations (21)
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Alerts, danger dialogs, inline popconfirms, loading screens, and toast notifications.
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
            <CardHeader><CardTitle>Inline Confirmation Prompts</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <PopConfirm title="Reboot production instance?" onConfirm={() => alert('Rebooting')}>
                <Button size="sm" variant="outline">Reboot Instance</Button>
              </PopConfirm>

              <Button size="sm" variant="danger" onClick={() => setIsDangerOpen(true)}>
                Destroy Cluster Container
              </Button>

              <DangerConfirmDialog
                isOpen={isDangerOpen}
                title="Destroy Production Cluster"
                message="Are you sure you want to destroy cluster 'prod-us-east-1'? All node data will be permanently wiped."
                onConfirm={() => { alert('Destroyed'); setIsDangerOpen(false); }}
                onCancel={() => setIsDangerOpen(false)}
              />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Loading Screens & Banners</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Alert severity="success">Success: Deployment successfully rolled out across 12 pods.</Alert>
              <LoadingScreen message="Syncing Kubernetes cluster state..." />
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Feedback Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Feedback Components Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
