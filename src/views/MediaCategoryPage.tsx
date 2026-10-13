import React, { useState } from 'react';
import { Icon, Carousel, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const MediaCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');

  const sampleCode = `import { Image, Icon, Carousel } from 'ifra-ui';

export function MediaExample() {
  return (
    <div>
      <Image src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Beach" />
      <Icon name="star" size={24} color="#f59e0b" />
      <Carousel items={['https://images.unsplash.com/photo-1507525428034-b723cf961d3e']} />
    </div>
  );
}`;

  const propsData = [
    { name: 'Image', type: 'src, alt, style', defaultVal: '-', description: 'Responsive image wrapper.' },
    { name: 'Icon', type: 'name: user|settings|search|bell|star|check|lock, size: number, color', defaultVal: "'currentColor'", description: 'SVG glyph icon element.' },
    { name: 'Carousel', type: 'items: string[] (image URLs)', defaultVal: '-', description: 'Interactive image slider carousel.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 9 / Media
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Media & Iconography
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Image, ImageGallery, Avatar, Icon, Video, Carousel.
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
            <CardHeader><CardTitle>Design System Icons</CardTitle></CardHeader>
            <CardContent style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <Icon name="search" size={28} color="#2563eb" />
              <Icon name="settings" size={28} color="#475569" />
              <Icon name="bell" size={28} color="#eab308" />
              <Icon name="star" size={28} color="#f59e0b" />
              <Icon name="check" size={28} color="#16a34a" />
              <Icon name="lock" size={28} color="#dc2626" />
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Image Carousel Slider</CardTitle></CardHeader>
            <CardContent>
              <Carousel
                items={[
                  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&auto=format&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&auto=format&fit=crop&q=80',
                ]}
              />
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Media Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Media Component Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
