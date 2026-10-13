import React, { useState } from 'react';
import { Dialog, Drawer, Popover, Tooltip, ConfirmDialog, Button, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const OverlayCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const sampleCode = `import { Dialog, Drawer, Tooltip, ConfirmDialog, Button } from 'ifra-ui';

export function OverlayExample() {
  return (
    <div>
      <Tooltip content="Helper tooltip">
        <Button>Hover Me</Button>
      </Tooltip>

      <Dialog isOpen={true} onClose={() => {}} title="Modal Title">
        Dialog content
      </Dialog>

      <Drawer isOpen={true} onClose={() => {}} title="Side Drawer">
        Drawer content
      </Drawer>

      <ConfirmDialog
        isOpen={true}
        title="Confirm Deletion"
        message="Are you sure you want to delete this resource?"
        onConfirm={() => {}}
        onCancel={() => {}}
      />
    </div>
  );
}`;

  const propsData = [
    { name: 'Dialog', type: 'isOpen: boolean, onClose: () => void, title: ReactNode', defaultVal: '-', description: 'Modal dialog popover.' },
    { name: 'Drawer', type: 'isOpen: boolean, onClose: () => void, title: string', defaultVal: '-', description: 'Slide-in side panel drawer.' },
    { name: 'Tooltip', type: 'content: string, children: ReactNode', defaultVal: '-', description: 'Hover caption tooltip.' },
    { name: 'Popover', type: 'trigger: ReactNode, content: ReactNode', defaultVal: '-', description: 'Contextual popover overlay container.' },
    { name: 'ConfirmDialog', type: 'isOpen, title, message, onConfirm, onCancel', defaultVal: '-', description: 'Action confirmation prompt.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 7 / Overlay
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Overlays, Modals & Triggers
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Dialog, Modal, Drawer, Popover, Tooltip, ContextMenu, ConfirmDialog.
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
            <CardHeader><CardTitle>Dialog & Drawer Controls</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Button variant="primary" onClick={() => setIsDialogOpen(true)}>Open Modal Dialog</Button>
              <Button variant="secondary" onClick={() => setIsDrawerOpen(true)}>Open Side Drawer</Button>
              <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>Trigger Confirm Prompt</Button>

              <Dialog isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} title="System Notification">
                This is an overlay dialog component rendering inside a React Portal.
              </Dialog>

              <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Resource Configuration">
                <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Side drawer panel configuration settings and options.</p>
              </Drawer>

              <ConfirmDialog
                isOpen={isConfirmOpen}
                title="Delete Server Instance"
                message="Are you sure you want to delete server 'us-east-web-01'? This action cannot be undone."
                onConfirm={() => { alert('Deleted'); setIsConfirmOpen(false); }}
                onCancel={() => setIsConfirmOpen(false)}
              />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Tooltips & Popovers</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <Tooltip content="Tooltip caption info">
                <Button variant="outline">Hover for Tooltip</Button>
              </Tooltip>

              <Popover
                trigger={<Button variant="outline">Click Popover ▾</Button>}
                content={
                  <div>
                    <h4 style={{ margin: '0 0 4px', fontSize: '0.9rem' }}>Popover Title</h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>Custom popup content container overlay.</p>
                  </div>
                }
              />
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Overlays Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Overlay Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
