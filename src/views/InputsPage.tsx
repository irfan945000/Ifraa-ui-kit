import React, { useState } from 'react';
import {
  ActionButton, ActionMenu, Count, MultiSelect, SearchBar,
  Card, CardHeader, CardTitle, CardContent, Tabs
} from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const InputsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [countVal, setCountVal] = useState(3);
  const [selectedMulti, setSelectedMulti] = useState(['US-East', 'EU-West']);

  const sampleCode = `import { ActionButton, ActionMenu, SearchBar, LoadingButton, Count, MultiSelect } from 'ifra-ui';

export function InputsExample() {
  return (
    <div>
      <SearchBar placeholder="Search cluster resources..." />
      <ActionButton label="Create Node" />
      <ActionMenu actions={[{ label: 'Reboot', onClick: () => {} }]} />
      <Count count={3} onChange={(val) => console.log(val)} />
      <MultiSelect options={['US-East', 'US-West', 'EU-West']} selected={['US-East']} onChange={() => {}} />
    </div>
  );
}`;

  const propsData = [
    { name: 'Inputs Components', type: '32 Input Controls', defaultVal: '-', description: 'ActionButton, ActionMenu, AsyncSelect, Button, Checkbox, CheckboxButton, CheckboxInput, ControlledSelect, Count, DatePicker, DateRangePicker, DateTimePickerPanel, Editor, File, FileDrop, Input, LoadingButton, MultiChipSelect, MultiInput, MultiSelect, MultiToggleSwitch, Radio, RadioGroup, SearchBar, Select, SimpleCount, Slider, Switch, TextField, Toggle, UploadButton, ValidatedInput.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 2 / Inputs
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          🎛️ Input Controls (32)
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Action buttons, search bars, multi-selects, steppers, date pickers, and validated controls.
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
            <CardHeader><CardTitle>Action Triggers & Search</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <SearchBar placeholder="Search instance ID..." />
              <ActionButton label="Deploy Node" icon={<span>🚀</span>} />
              <ActionMenu
                actions={[
                  { label: '⚙️ Configure', onClick: () => {} },
                  { label: '🔄 Restart', onClick: () => {} },
                ]}
              />
              <Count count={countVal} onChange={setCountVal} />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Multi-Selects & Filters</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                  Target Availability Zones
                </label>
                <MultiSelect
                  options={['US-East (Virginia)', 'US-West (Oregon)', 'EU-West (Frankfurt)', 'AP-South (Mumbai)']}
                  selected={selectedMulti}
                  onChange={setSelectedMulti}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Inputs Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Inputs Components Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
