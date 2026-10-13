import React, { useState } from 'react';
import { Input, TextField, Switch, Checkbox, Radio, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const FormsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [textVal, setTextVal] = useState('');
  const [emailVal, setEmailVal] = useState('user@domain.com');
  const [switchState, setSwitchState] = useState(true);
  const [checkState, setCheckState] = useState(true);
  const [radioState, setRadioState] = useState('a');

  const sampleCode = `import { TextField, Input, Switch, Checkbox, Radio } from 'ifra-ui';

export function FormExample() {
  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <TextField
        label="Email Address"
        placeholder="alex@example.com"
        required
        helperText="We will keep your email safe."
      />

      <Input placeholder="Search records..." startAdornment={<span>🔍</span>} />

      <Switch label="Enable Notifications" checked={true} />

      <Checkbox label="Agree to Terms & Conditions" checked={true} />

      <Radio label="Option A" name="choice" checked={true} />
    </form>
  );
}`;

  const inputPropsData = [
    { name: 'variant', type: "'outlined' | 'filled' | 'standard'", defaultVal: "'outlined'", description: 'Visual style variant of the input border and background.' },
    { name: 'inputSize', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Height and font size scale.' },
    { name: 'error', type: 'boolean', defaultVal: 'false', description: 'Highlights border in error state color.' },
    { name: 'startAdornment', type: 'ReactNode', defaultVal: 'undefined', description: 'Icon or prefix element inside start of input.' },
    { name: 'endAdornment', type: 'ReactNode', defaultVal: 'undefined', description: 'Icon or suffix element inside end of input.' },
  ];

  const textFieldPropsData = [
    { name: 'label', type: 'string', defaultVal: 'undefined', description: 'Text label associated with the form field.' },
    { name: 'helperText', type: 'string', defaultVal: 'undefined', description: 'Helper caption text below the input.' },
    { name: 'errorMessage', type: 'string', defaultVal: 'undefined', description: 'Error message text that triggers error styling.' },
    { name: 'required', type: 'boolean', defaultVal: 'false', description: 'Displays red asterisk required indicator.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Components / Forms
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Form Control Components
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Accessible inputs, text fields, toggle switches, checkboxes, and radio buttons.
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Inputs & TextFields</CardTitle>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <TextField
                label="Full Name"
                placeholder="John Doe"
                value={textVal}
                onChange={(e) => setTextVal(e.target.value)}
              />

              <TextField
                label="Email"
                placeholder="user@example.com"
                required
                value={emailVal}
                onChange={(e) => setEmailVal(e.target.value)}
                helperText="We will send account updates to this email."
              />

              <Input
                placeholder="Search..."
                startAdornment={<span>🔍</span>}
              />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Toggles & Choices</CardTitle>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Switch</div>
                <Switch
                  checked={switchState}
                  onChange={(e) => setSwitchState(e.target.checked)}
                  label={switchState ? 'Notifications Active' : 'Notifications Muted'}
                />
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Checkbox</div>
                <Checkbox
                  checked={checkState}
                  onChange={(e) => setCheckState(e.target.checked)}
                  label="Receive weekly newsletter"
                />
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Radio Group</div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Radio name="plan" checked={radioState === 'a'} onChange={() => setRadioState('a')} label="Starter" />
                  <Radio name="plan" checked={radioState === 'b'} onChange={() => setRadioState('b')} label="Pro" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Forms Usage Code</CardTitle>
          </CardHeader>
          <CardContent>
            <CodeBlock code={sampleCode} language="tsx" />
          </CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="InputProps Reference" propsList={inputPropsData} />
            <PropsTable title="TextFieldProps Reference" propsList={textFieldPropsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
