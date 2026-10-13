import React, { useState } from 'react';
import {
  Button,
  TextField,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Alert,
  Avatar,
  Badge,
  Switch,
  Checkbox,
  Radio,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
  Tabs,
} from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const OverviewPage: React.FC = () => {
  const [activeTopTab, setActiveTopTab] = useState('preview');
  const [activeTab, setActiveTab] = useState('tab1');
  const [switch1, setSwitch1] = useState(true);
  const [switch2, setSwitch2] = useState(false);
  const [switch3, setSwitch3] = useState(true);
  const [radioVal, setRadioVal] = useState('opt1');
  const [check1, setCheck1] = useState(true);
  const [check2, setCheck2] = useState(false);
  const [check3, setCheck3] = useState(true);
  const [page, setPage] = useState(1);

  const dashboardCode = `import { Button, Card, CardHeader, CardTitle, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell, Badge, Alert, Tabs } from 'ifra-ui';

export function EnterpriseDashboard() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
      <Card variant="elevated">
        <CardHeader><CardTitle>Action Controls</CardTitle></CardHeader>
        <Button variant="primary">Deploy Cluster</Button>
      </Card>

      <Card variant="elevated">
        <CardHeader><CardTitle>Active Nodes Table</CardTitle></CardHeader>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>ID</TableHeaderCell>
              <TableHeaderCell>STATUS</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>i-0941ab</TableCell>
              <TableCell><Badge variant="success">Active</Badge></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}`;

  const propsData = [
    { name: 'ThemeProvider', type: 'theme: Theme', defaultVal: 'defaultTheme', description: 'Design system context provider wrapper.' },
    { name: 'Grid Layout', type: 'columns: number, gap: string', defaultVal: '3-column responsive', description: 'Responsive CSS Grid dashboard wrapper.' },
    { name: 'Design Tokens', type: 'colors, typography, spacing, shadows', defaultVal: 'Ignite UI dark/light theme', description: 'Theme design tokens scale.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Overview / System Dashboard
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          📊 Enterprise Overview Dashboard
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Ignite UI Kit style system overview featuring buttons, forms, cards, tables, charts, alerts, avatars, and control widgets.
        </p>
      </div>

      <Tabs
        tabs={[
          { id: 'preview', label: '👁️ Preview' },
          { id: 'code', label: '💻 Code Example' },
          { id: 'docs', label: '📖 Documentation' },
        ]}
        activeTab={activeTopTab}
        onTabChange={setActiveTopTab}
        variant="pills"
      />

      {activeTopTab === 'preview' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {/* 1. Buttons */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <Button variant="primary" style={{ backgroundColor: '#1e3a8a' }}>Primary</Button>
              <Button variant="primary" style={{ backgroundColor: '#1e3a8a' }}>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </Card>

          {/* 2. Button 2 */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Button Variants</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <Button variant="primary" style={{ backgroundColor: '#2563eb' }}>Primary</Button>
              <Button variant="primary" style={{ backgroundColor: '#93c5fd', color: '#1e3a8a' }}>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </Card>

          {/* 3. Form Input */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Form Input</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TextField label="Text" placeholder="Text input" inputSize="sm" />
              <TextField
                label="Search"
                placeholder="Search..."
                inputSize="sm"
                startAdornment={<span style={{ fontSize: '0.8rem' }}>🔍</span>}
              />
              <TextField
                label="Datepicker"
                placeholder="Datepicker"
                inputSize="sm"
                endAdornment={<span style={{ fontSize: '0.8rem' }}>📅</span>}
              />
            </div>
          </Card>

          {/* 4. Cards */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Cards</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                <div style={{ height: '70px', backgroundColor: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                  🖼️
                </div>
                <div style={{ padding: '0.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>Lorem ipsum</div>
                  <div style={{ fontSize: '0.65rem', color: '#64748b' }}>Lorem ipsum dolor sit amet.</div>
                </div>
              </div>

              <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                <div style={{ height: '70px', backgroundColor: '#475569', backgroundImage: 'linear-gradient(to bottom right, #334155, #0f172a)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1rem' }}>
                  ⛰️
                </div>
                <div style={{ padding: '0.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>Lorem ipsum</div>
                  <div style={{ fontSize: '0.65rem', color: '#64748b' }}>Lorem ipsum dolor sit amet.</div>
                </div>
              </div>

              <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                <div style={{ height: '70px', backgroundColor: '#3b82f6', backgroundImage: 'linear-gradient(to bottom right, #2563eb, #1e40af)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1rem' }}>
                  🏙️
                </div>
                <div style={{ padding: '0.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>Lorem ipsum</div>
                  <div style={{ fontSize: '0.65rem', color: '#64748b' }}>Lorem ipsum dolor sit amet.</div>
                </div>
              </div>
            </div>
          </Card>

          {/* 5. Data Table */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Data Table</CardTitle>
            </CardHeader>
            <div style={{ padding: '0.5rem 1rem 1rem' }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeaderCell>#</TableHeaderCell>
                    <TableHeaderCell>Name ↕</TableHeaderCell>
                    <TableHeaderCell style={{ textAlign: 'right' }}>Sorting ↕</TableHeaderCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>1</TableCell>
                    <TableCell><Badge variant="primary">Primary</Badge></TableCell>
                    <TableCell style={{ textAlign: 'right', fontWeight: 600 }}>10,000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2</TableCell>
                    <TableCell><Badge variant="primary">Primary</Badge></TableCell>
                    <TableCell style={{ textAlign: 'right', fontWeight: 600 }}>16,000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>3</TableCell>
                    <TableCell><Badge variant="neutral">Header 3</Badge></TableCell>
                    <TableCell style={{ textAlign: 'right', fontWeight: 600 }}>10,000</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* 6. Tabs & Pagination */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Tabs & Pagination</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Tabs
                tabs={[
                  { id: 'tab1', label: 'Taboon' },
                  { id: 'tab2', label: 'Pagination' },
                ]}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                variant="underline"
              />

              <Tabs
                tabs={[
                  { id: 'p1', label: 'Primary' },
                  { id: 'p2', label: 'Pagination' },
                ]}
                activeTab="p1"
                onTabChange={() => {}}
                variant="pills"
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Button size="sm" variant="outline" style={{ minWidth: '32px', padding: 0 }}>‹</Button>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Button
                    key={n}
                    size="sm"
                    variant={page === n ? 'primary' : 'ghost'}
                    onClick={() => setPage(n)}
                    style={{ minWidth: '32px', padding: 0 }}
                  >
                    {n}
                  </Button>
                ))}
                <Button size="sm" variant="outline" style={{ minWidth: '32px', padding: 0 }}>›</Button>
              </div>
            </div>
          </Card>

          {/* 7. Pagination Bar */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Pagination</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                <span style={{ cursor: 'pointer', color: '#64748b' }}>‹</span>
                <span style={{ backgroundColor: '#1e40af', color: '#fff', padding: '4px 10px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 600 }}>1</span>
                <span style={{ padding: '4px 10px', fontSize: '0.85rem', color: '#64748b' }}>2</span>
                <span style={{ padding: '4px 10px', fontSize: '0.85rem', color: '#64748b' }}>3</span>
                <span style={{ padding: '4px 10px', fontSize: '0.85rem', color: '#64748b' }}>4</span>
                <span style={{ cursor: 'pointer', color: '#64748b' }}>›</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', backgroundColor: '#f8fafc', padding: '0.5rem', borderRadius: '8px' }}>
                <span style={{ cursor: 'pointer', color: '#94a3b8' }}>‹</span>
                <span style={{ backgroundColor: '#cbd5e1', color: '#334155', padding: '2px 8px', borderRadius: '4px', fontSize: '0.85rem' }}>1</span>
                <span style={{ cursor: 'pointer', color: '#94a3b8' }}>›</span>
              </div>
            </div>
          </Card>

          {/* 8. Alerts */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Alerts</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Alert severity="success">Alert alerts</Alert>
              <Alert severity="warning">Alert alert</Alert>
              <Alert severity="info">Allocated</Alert>
            </div>
          </Card>

          {/* 9. Avatars */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Avatars</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Avatar name="Sarah Connor" status="online" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" />
                <Avatar name="Alex Mercer" status="online" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" />
                <Avatar name="David Kim" status="online" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <Avatar icon={<span>👤</span>} size="sm" />
                <Avatar icon={<span>👥</span>} size="sm" />
                <Avatar icon={<span>⚖️</span>} size="sm" />
              </div>
            </div>
          </Card>

          {/* 10. Line Chart */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Charts</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem' }}>
              <svg viewBox="0 0 300 100" style={{ width: '100%', height: '100px' }}>
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M 10,80 Q 75,90 150,50 T 290,20 L 290,100 L 10,100 Z" fill="url(#chartGrad)" />
                <path d="M 10,80 Q 75,90 150,50 T 290,20" fill="none" stroke="#2563eb" strokeWidth="2.5" />
                <circle cx="290" cy="20" r="4" fill="#1d4ed8" stroke="#fff" strokeWidth="2" />
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: '#64748b', marginTop: '4px' }}>
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
              </div>
            </div>
          </Card>

          {/* 11. Bar Chart */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Bar</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '80px', padding: '0 10px' }}>
                <div style={{ width: '16px', height: '50px', backgroundColor: '#1d4ed8', borderRadius: '2px' }} />
                <div style={{ width: '16px', height: '75px', backgroundColor: '#2563eb', borderRadius: '2px' }} />
                <div style={{ width: '16px', height: '35px', backgroundColor: '#3b82f6', borderRadius: '2px' }} />
                <div style={{ width: '16px', height: '60px', backgroundColor: '#1d4ed8', borderRadius: '2px' }} />
                <div style={{ width: '16px', height: '80px', backgroundColor: '#1e40af', borderRadius: '2px' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: '#64748b', marginTop: '4px' }}>
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
              </div>
            </div>
          </Card>

          {/* 12. Icon Set */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Icon Set</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.75rem', textAlign: 'center', fontSize: '1.1rem' }}>
              <span>🎛️</span><span>⬇️</span><span>❤️</span><span>📅</span><span>⏰</span><span>⚙️</span>
              <span>🏠</span><span>📁</span><span>🔍</span><span>🖼️</span><span>📊</span><span>🔒</span>
              <span>⚠️</span><span>💬</span><span>⚙️</span><span>🛠️</span><span>🔒</span><span>☁️</span>
              <span>ℹ️</span><span>💻</span><span>⚙️</span><span>📦</span><span>🚀</span><span>🔔</span>
            </div>
          </Card>

          {/* 13. Switch */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Switch</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Switch checked={switch1} onChange={(e) => setSwitch1(e.target.checked)} label="Switch" />
              <Switch checked={switch2} onChange={(e) => setSwitch2(e.target.checked)} label="Radio" />
              <Switch checked={switch3} onChange={(e) => setSwitch3(e.target.checked)} label="Radio" />
              <Switch checked={false} label="Checkbox" />
            </div>
          </Card>

          {/* 14. Radio & Checkbox */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Radio & Checkbox</CardTitle>
            </CardHeader>
            <div style={{ padding: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <Radio name="demo" checked={radioVal === 'opt1'} onChange={() => setRadioVal('opt1')} label="Radio" />
                <Radio name="demo" checked={radioVal === 'opt2'} onChange={() => setRadioVal('opt2')} label="Radio" />
                <Radio name="demo" checked={radioVal === 'opt3'} onChange={() => setRadioVal('opt3')} label="Radio" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <Checkbox checked={check1} onChange={(e) => setCheck1(e.target.checked)} label="Checkbox" />
                <Checkbox checked={check2} onChange={(e) => setCheck2(e.target.checked)} label="Checkbox" />
                <Checkbox checked={check3} onChange={(e) => setCheck3(e.target.checked)} label="Checkbox" />
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTopTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Dashboard Code Example</CardTitle></CardHeader>
          <CardContent style={{ padding: '1.5rem' }}>
            <CodeBlock code={dashboardCode} language="tsx" />
          </CardContent>
        </Card>
      )}

      {activeTopTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Overview System Dashboard Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
