import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const ShadersPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');

  const sampleCode = `import { theme } from 'ifra-ui';

export function GlassmorphismShaderExample() {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #6366f1 0%, #d946ef 100%)',
        padding: '2rem',
        borderRadius: '16px',
      }}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '12px',
          padding: '1.5rem',
          color: '#ffffff',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        }}
      >
        <h3>Glassmorphic Card Shader</h3>
        <p>Dynamic translucent blur effect with high contrast readability.</p>
      </div>
    </div>
  );
}`;

  const shaderTokensData = [
    { name: 'Glassmorphic Blur', type: 'backdropFilter', defaultVal: "'blur(12px)'", description: 'Creates a frosty semi-transparent glass background effect.' },
    { name: 'Primary Glow', type: 'boxShadow', defaultVal: "'0 0 20px rgba(99, 102, 241, 0.4)'", description: 'Ambient aura glow effect around interactive elements.' },
    { name: 'Gradient Shift', type: 'linearGradient', defaultVal: "'linear-gradient(135deg, #4f46e5, #06b6d4)'", description: 'Modern vibrant gradient backdrop overlay.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Design System / Shaders
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Shaders & Visual Effects
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Glassmorphism backdrops, vibrant ambient glow shaders, and gradient visual tokens.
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
          {/* Glassmorphic Shader */}
          <div
            style={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #9333ea 50%, #ec4899 100%)',
              padding: '1.75rem',
              borderRadius: '16px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.18)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                borderRadius: '12px',
                padding: '1.5rem',
                color: '#ffffff',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
              }}
            >
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.9 }}>Glass Shader</div>
              <h3 style={{ margin: '0.5rem 0', fontSize: '1.3rem' }}>Glassmorphism Backdrop</h3>
              <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                Modern frosted glass aesthetic created with backdrop-filter blur and translucent borders.
              </p>
              <Button variant="outline" style={{ color: '#fff', borderColor: '#fff', marginTop: '0.5rem' }}>
                Explore Shader
              </Button>
            </div>
          </div>

          {/* Ambient Glow Shader */}
          <Card variant="elevated" style={{ position: 'relative', overflow: 'hidden' }}>
            <CardHeader>
              <CardTitle>Ambient Glow Shader</CardTitle>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                  boxShadow: '0 0 35px rgba(99, 102, 241, 0.6), 0 0 60px rgba(6, 182, 212, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '2.5rem',
                }}
              >
                ✨
              </div>
              <p style={{ fontSize: '0.85rem', color: '#64748b', textAlign: 'center' }}>
                Neon ambient glow aura shader effect for high-priority status widgets and CTAs.
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Shader Styling Code</CardTitle>
          </CardHeader>
          <CardContent>
            <CodeBlock code={sampleCode} language="tsx" />
          </CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Shader Visual Tokens" propsList={shaderTokensData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
