import React, { useState } from 'react';
import { ThemeCustomizer, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const ThemeCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');

  const sampleCode = `import { ThemeProvider, theme, ThemeCustomizer } from 'ifra-ui';

export function ThemeExample() {
  return (
    <ThemeProvider theme={theme}>
      <ThemeCustomizer />
    </ThemeProvider>
  );
}`;

  const propsData = [
    { name: 'ThemeProvider', type: 'theme?: Theme, children: ReactNode', defaultVal: 'defaultTheme', description: 'React Context Provider wrapping app with design tokens.' },
    { name: 'ThemeCustomizer', type: '-', defaultVal: '-', description: 'Interactive theme switcher and accent customizer widget.' },
    { name: 'ColorTokens', type: 'colors (primary, secondary, neutral, success, warning, error, info)', defaultVal: '-', description: 'Design system color palette tokens.' },
    { name: 'TypographyTokens', type: 'typography (fontFamily, fontSize, fontWeight, lineHeight)', defaultVal: '-', description: 'Typography tokens scale.' },
    { name: 'SpacingTokens', type: 'spacing (xs, sm, md, lg, xl, 2xl, 3xl)', defaultVal: '-', description: '8pt grid spacing tokens.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 12 / Theme & Design System
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Theme Tokens & Customizer
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          ThemeProvider, CssBaseline, ColorTokens, TypographyTokens, SpacingTokens, ShadowTokens, LightTheme, DarkTheme, ThemeCustomizer.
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
            <CardHeader><CardTitle>Live Theme Switcher & Accent Palette</CardTitle></CardHeader>
            <CardContent>
              <ThemeCustomizer />
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Theme Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Theme System Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
