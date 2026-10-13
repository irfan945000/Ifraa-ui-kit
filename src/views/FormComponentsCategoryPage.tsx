import React, { useState } from 'react';
import { TextField, Textarea, Select, Slider, NumberInput, FileUpload, ColorPicker, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const FormComponentsCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [sliderVal, setSliderVal] = useState(50);
  const [numberVal, setNumberVal] = useState(10);
  const [colorVal, setColorVal] = useState('#6366f1');

  const sampleCode = `import { TextField, Textarea, Select, Slider, FileUpload, ColorPicker } from 'ifra-ui';

export function FormExample() {
  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <TextField label="Title" placeholder="Project name" required />
      <Textarea placeholder="Project description..." />
      <Select
        options={[
          { label: 'Development', value: 'dev' },
          { label: 'Production', value: 'prod' },
        ]}
      />
      <Slider value={50} min={0} max={100} />
      <FileUpload onFileSelect={(file) => console.log(file.name)} />
      <ColorPicker value="#6366f1" />
    </form>
  );
}`;

  const propsData = [
    { name: 'TextField', type: 'label, placeholder, error, helperText, required', defaultVal: '-', description: 'Labelled text input field.' },
    { name: 'Textarea', type: 'placeholder, error, rows', defaultVal: '-', description: 'Multiline textarea input.' },
    { name: 'Select', type: 'options: { label, value }[]', defaultVal: '-', description: 'Accessible dropdown select element.' },
    { name: 'Slider', type: 'min, max, value, onChange', defaultVal: '0-100', description: 'Range slider input control.' },
    { name: 'NumberInput', type: 'value, onChange, step', defaultVal: '-', description: 'Numerical input stepper.' },
    { name: 'FileUpload', type: 'onFileSelect: (file: File) => void', defaultVal: '-', description: 'Drag-and-drop file upload zone.' },
    { name: 'ColorPicker', type: 'value: string, onChange', defaultVal: "'#6366f1'", description: 'Color selection control.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 4 / Form Components
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Complete Form Controls
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          TextField, Input, Textarea, Select, MultiSelect, Checkbox, Radio, Switch, Slider, NumberInput, FileUpload, ColorPicker.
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
            <CardHeader><CardTitle>Text & Selection Controls</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <TextField label="Username" placeholder="alex_dev" required />
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Environment</label>
                <Select
                  options={[
                    { label: 'Development (us-east-1)', value: 'dev' },
                    { label: 'Staging (us-west-2)', value: 'stg' },
                    { label: 'Production (eu-central-1)', value: 'prod' },
                  ]}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Description</label>
                <Textarea placeholder="Enter project notes..." />
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Advanced Inputs & Upload</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Capacity Slider ({sliderVal}%)
                </label>
                <Slider value={sliderVal} onChange={(e: any) => setSliderVal(Number(e.target.value))} />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Number Stepper</label>
                <NumberInput value={numberVal} onChange={(e: any) => setNumberVal(Number(e.target.value))} />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Brand Color Accent</label>
                <ColorPicker value={colorVal} onChange={setColorVal} />
              </div>

              <FileUpload />
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Form Controls Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Form Components Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
