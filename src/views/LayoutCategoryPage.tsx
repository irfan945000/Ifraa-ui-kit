import React, { useState } from 'react';
import { Box, Grid, Flex, Divider, AspectRatio, Center, Card, CardHeader, CardTitle, CardContent, Tabs } from '../index';
import { CodeBlock } from './CodeBlock';
import { PropsTable } from './PropsTable';

export const LayoutCategoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preview');

  const sampleCode = `import { Box, Container, Stack, Grid, Flex, Divider, AspectRatio, Center } from 'ifra-ui';

export function LayoutExample() {
  return (
    <Container maxWidth="lg">
      <Stack direction="column" gap="1rem">
        <Box bg="#e0e7ff" padding="1rem" borderRadius="8px">
          Box Container Element
        </Box>
        
        <Flex justify="space-between">
          <Center style={{ width: '100px', height: '40px', background: '#cbd5e1' }}>
            Centered Content
          </Center>
        </Flex>

        <Divider orientation="horizontal" />

        <Grid columns={3} gap="1rem">
          <Box bg="#f1f5f9" padding="1rem">Grid Item 1</Box>
          <Box bg="#f1f5f9" padding="1rem">Grid Item 2</Box>
          <Box bg="#f1f5f9" padding="1rem">Grid Item 3</Box>
        </Grid>
      </Stack>
    </Container>
  );
}`;

  const propsData = [
    { name: 'Box', type: 'BoxProps (padding, margin, bg, color, borderRadius)', defaultVal: '-', description: 'Flexible primitive layout block container.' },
    { name: 'Container', type: 'ContainerProps (maxWidth: sm|md|lg|xl|full)', defaultVal: "'lg'", description: 'Centers content horizontally with maximum layout constraints.' },
    { name: 'Stack', type: 'StackProps (direction: row|column, gap)', defaultVal: "'column'", description: 'Distributes child items along a vertical or horizontal axis.' },
    { name: 'Grid', type: 'GridProps (columns, gap)', defaultVal: '3', description: 'CSS Grid container layout.' },
    { name: 'Flex', type: 'FlexProps (align, justify, wrap, gap)', defaultVal: '-', description: 'Flexbox layout wrapper component.' },
    { name: 'Divider', type: 'orientation: horizontal|vertical', defaultVal: "'horizontal'", description: 'Visual divider line for content separation.' },
    { name: 'AspectRatio', type: 'ratio: number (16/9, 4/3, 1/1)', defaultVal: '16/9', description: 'Maintains responsive aspect ratio container.' },
  ];

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Category 1 / Layout
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
          Layout Primitives
        </h2>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          Box, Container, Stack, Grid, Flex, Divider, Spacer, AspectRatio, and Center.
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
            <CardHeader><CardTitle>Grid & Stack Layout</CardTitle></CardHeader>
            <CardContent>
              <Grid columns={3} gap="1rem">
                <Box bg="#e0e7ff" color="#3730a3" padding="1.5rem" borderRadius="8px">Grid Item 1 (Box)</Box>
                <Box bg="#e0e7ff" color="#3730a3" padding="1.5rem" borderRadius="8px">Grid Item 2 (Box)</Box>
                <Box bg="#e0e7ff" color="#3730a3" padding="1.5rem" borderRadius="8px">Grid Item 3 (Box)</Box>
              </Grid>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader><CardTitle>Flex, Divider & Center</CardTitle></CardHeader>
            <CardContent>
              <Flex justify="space-between" align="center">
                <Box bg="#f1f5f9" padding="0.75rem 1.5rem" borderRadius="6px">Flex Left</Box>
                <Center style={{ width: '120px', height: '40px', backgroundColor: '#6366f1', color: '#fff', borderRadius: '6px' }}>Centered</Center>
                <Box bg="#f1f5f9" padding="0.75rem 1.5rem" borderRadius="6px">Flex Right</Box>
              </Flex>
              <Divider orientation="horizontal" style={{ margin: '1.5rem 0' }} />
              <div style={{ width: '200px' }}>
                <AspectRatio ratio={16 / 9}>
                  <Center style={{ backgroundColor: '#0f172a', color: '#38bdf8', height: '100%', borderRadius: '8px' }}>16:9 Aspect Ratio</Center>
                </AspectRatio>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'code' && (
        <Card variant="elevated">
          <CardHeader><CardTitle>Layout Usage Code</CardTitle></CardHeader>
          <CardContent><CodeBlock code={sampleCode} language="tsx" /></CardContent>
        </Card>
      )}

      {activeTab === 'docs' && (
        <Card variant="elevated">
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <PropsTable title="Layout Component Props Reference" propsList={propsData} />
          </CardContent>
        </Card>
      )}
    </div>
  );
};
