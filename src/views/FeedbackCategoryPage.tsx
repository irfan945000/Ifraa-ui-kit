import React, { useState } from 'react';
import { Alert, Spinner, CircularProgress, LinearProgress, Skeleton, Snackbar, LoadingOverlay, Button, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const FeedbackCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [isLoadingOverlay, setIsLoadingOverlay] = useState(false);

  const sampleCode = `import { Alert, Spinner, CircularProgress, LinearProgress, Skeleton, Snackbar } from 'ifra-ui';

export function FeedbackExample() {
  return (
    <div>
      <Alert severity="success">Deployment successful!</Alert>
      <Spinner size={32} />
      <CircularProgress value={75} />
      <LinearProgress value={60} />
      <Skeleton width="100%" height="24px" />
      <Snackbar message="Settings saved" isOpen={true} onClose={() => {}} />
    </div>
  );
}`;

  const propsData = [
    { name: 'Alert', type: "severity: 'success' | 'warning' | 'info' | 'error'", defaultVal: "'info'", description: 'Alert message banner.' },
    { name: 'Spinner', type: 'size: number, color: string', defaultVal: '24', description: 'Spinning loader icon.' },
    { name: 'CircularProgress', type: 'value: number (0-100), size: number', defaultVal: '65', description: 'Circular progress indicator.' },
    { name: 'LinearProgress', type: 'value: number (0-100), height: number', defaultVal: '40', description: 'Linear horizontal progress bar.' },
    { name: 'Skeleton', type: 'width: string, height: string, borderRadius: string', defaultVal: '-', description: 'Placeholder loading skeleton animation.' },
    { name: 'Snackbar', type: 'message: string, isOpen: boolean, onClose: () => void', defaultVal: '-', description: 'Floating notification toast.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 5 / Feedback
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Feedback & Progress Indicators
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Alert, Snackbar, Progress, CircularProgress, LinearProgress, Skeleton, Spinner, LoadingOverlay.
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
            <CardHeader><CardTitle>Alert Banners & Snackbar</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Alert severity="success">Success: Database migration completed.</Alert>
              <Alert severity="warning">Warning: Storage capacity at 88%.</Alert>
              <Alert severity="error">Error: Unable to connect to cluster.</Alert>
              <Alert severity="info">Info: Scheduled maintenance in 2 hours.</Alert>

              <div style={{ marginTop: '0.5rem' }}>
                <Button size="sm" variant="primary" onClick={() => setShowSnackbar(true)}>Trigger Toast Snackbar</Button>
                <Snackbar message="Action executed successfully!" isOpen={showSnackbar} onClose={() => setShowSnackbar(false)} />
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Spinners, Progress & Skeleton</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <Spinner size={32} />
                <CircularProgress value={75} size={54} />
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>Linear Progress</div>
                <LinearProgress value={60} />
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>Skeleton Loaders</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <Skeleton width="100%" height="16px" />
                  <Skeleton width="80%" height="16px" />
                  <Skeleton width="40%" height="16px" />
                </div>
              </div>

              <LoadingOverlay isLoading={isLoadingOverlay}>
                <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Card Content Container</div>
                  <Button size="sm" variant="secondary" style={{ marginTop: '0.5rem' }} onClick={() => {
                    setIsLoadingOverlay(true);
                    setTimeout(() => setIsLoadingOverlay(false), 1500);
                  }}>
                    Simulate Loading Overlay
                  </Button>
                </div>
              </LoadingOverlay>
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
            <PropsTable title="Feedback Components Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
