import { useState, useRef, useEffect } from 'react';
import { ThemeProvider, theme, IfraLogo, Avatar, Badge, Button } from './index';
import { OverviewPage } from './views/OverviewPage';
import { DataDisplayPage } from './views/DataDisplayPage';
import { InputsPage } from './views/InputsPage';
import { FeedbackPage } from './views/FeedbackPage';
import { LayoutPage } from './views/LayoutPage';
import { NavigationPage } from './views/NavigationPage';
import { FormFieldPage } from './views/FormFieldPage';
import { ComponentDetailPage } from './views/ComponentDetailPage';

export function App() {
  const [activeNav, setActiveNav] = useState<string>('Overview');
  const [selectedSubComponent, setSelectedSubComponent] = useState<{ name: string; category: string } | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    DataDisplay: true,
    Inputs: true,
  });
  const [searchQuery, setSearchQuery] = useState('');

  // Right Sidebar & Theme State
  const [themeMode, setThemeMode] = useState<'light' | 'dark' | 'system'>('light');
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState<boolean>(true);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (themeMode === 'dark') {
      document.body.style.backgroundColor = '#0f172a';
      document.body.style.color = '#f8fafc';
    } else {
      document.body.style.backgroundColor = '#f1f5f9';
      document.body.style.color = '#0f172a';
    }
  }, [themeMode]);

  const categories = [
    {
      id: 'DataDisplay',
      label: 'Data Display',
      count: 57,
      icon: '📊',
      items: [
        'Accordion', 'AppLogo', 'AvailabilityZone', 'Avatar', 'Badge', 'Card', 'CardViewWrapper', 'Carousel', 'Charts', 'Chip', 'Collapse', 'CopyClipboard', 'CronDisplay', 'DBIcon', 'DataChip', 'DataChipList', 'DataList', 'DatabaseCard', 'DateDisplay', 'Descriptions', 'Dot', 'EmptyData', 'FlavorCard', 'GridViewWrapper', 'HoverCard', 'ImageCard', 'KeyValuePair', 'KubernetesDistributionPlatformIcon', 'Label', 'LabelBox', 'List', 'LogsTerminal', 'MonitoringCard', 'NetworkCard', 'OSIcon', 'ProductPricingChip', 'Progress', 'ResourceCardWrapper', 'ResourceDetailCard', 'ResourceLabelList', 'ResourceName', 'ResourceNavList', 'ResourceStatusHoverCard', 'RoleDisplay', 'SchedulerCalendar', 'Segmented', 'SelectableCard', 'SimpleMultiChipSelect', 'Specification', 'StatusChip', 'Tag', 'TagBox', 'TagList', 'TextWrapper', 'Tooltip', 'Typography', 'UnitFilter'
      ]
    },
    {
      id: 'Inputs',
      label: 'Inputs',
      count: 32,
      icon: '🎛️',
      items: [
        'ActionButton', 'ActionMenu', 'AsyncSelect', 'Button', 'Checkbox', 'CheckboxButton', 'CheckboxInput', 'ControlledSelect', 'Count', 'DatePicker', 'DateRangePicker', 'DateTimePickerPanel', 'Editor', 'File', 'FileDrop', 'Input', 'LoadingButton', 'MultiChipSelect', 'MultiInput', 'MultiSelect', 'MultiToggleSwitch', 'Radio', 'RadioGroup', 'SearchBar', 'Select', 'SimpleCount', 'Slider', 'Switch', 'TextField', 'Toggle', 'UploadButton', 'ValidatedInput'
      ]
    },
    {
      id: 'Feedback',
      label: 'Feedback',
      count: 21,
      icon: '💬',
      items: [
        'Alert', 'ConfirmModal', 'DangerConfirmDialog', 'Dialog', 'Drawer', 'ErrorBoundary', 'Loadable', 'Loader', 'LoadingScreen', 'LottieLoader', 'Modal', 'ModalBox', 'NotFoundScreen', 'Notification', 'PopConfirm', 'Popover', 'Skeleton', 'Snackbar', 'SnackbarAlert', 'Spinner', 'Toast'
      ]
    },
    {
      id: 'Layout',
      label: 'Layout',
      count: 19,
      icon: '📐',
      items: [
        'DashboardLayout', 'DetailLayout', 'DetailPageWrapper', 'Divider', 'Flex', 'FormCard', 'FormContainer', 'FormLayout', 'FormPageHeader', 'FormSummaryPanel', 'Grid', 'NotificationPopover', 'PageLayout', 'ProjectSwitcher', 'RegionSelector', 'Separator', 'Sidebar', 'Space', 'TopBar'
      ]
    },
    {
      id: 'Navigation',
      label: 'Navigation',
      count: 8,
      icon: '🧭',
      items: [
        'Breadcrumb', 'Link', 'Menu', 'PageBreadcrumb', 'Pagination', 'Steps', 'TabBox', 'Tabs'
      ]
    },
    {
      id: 'FormField',
      label: 'Form / Data Field',
      count: 2,
      icon: '📝',
      items: [
        'DataField', 'Table'
      ]
    },
  ];

  const toggleCategory = (catId: string) => {
    const isNowExpanded = !expandedCategories[catId];
    setExpandedCategories((prev) => ({
      ...prev,
      [catId]: isNowExpanded,
    }));

    if (isNowExpanded && categoryRefs.current[catId]) {
      setTimeout(() => {
        categoryRefs.current[catId]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    }
  };

  const handleSubComponentClick = (compName: string, catLabel: string) => {
    setSelectedSubComponent({ name: compName, category: catLabel });
    setActiveNav('');
  };

  const handleCategoryHeaderClick = (catId: string) => {
    toggleCategory(catId);
    setActiveNav(catId);
    setSelectedSubComponent(null);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsProfileMenuOpen(false);
    alert('Logged out successfully from IFRA UI KIT workspace session.');
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const renderActiveView = () => {
    if (selectedSubComponent) {
      return (
        <ComponentDetailPage
          componentName={selectedSubComponent.name}
          categoryName={selectedSubComponent.category}
        />
      );
    }

    switch (activeNav) {
      case 'DataDisplay':
        return <DataDisplayPage />;
      case 'Inputs':
        return <InputsPage />;
      case 'Feedback':
        return <FeedbackPage />;
      case 'Layout':
        return <LayoutPage />;
      case 'Navigation':
        return <NavigationPage />;
      case 'FormField':
        return <FormFieldPage />;
      case 'Overview':
      default:
        return <OverviewPage />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <div
        style={{
          display: 'flex',
          height: '100vh',
          maxHeight: '100vh',
          overflow: 'hidden',
          backgroundColor: themeMode === 'dark' ? '#0f172a' : '#f1f5f9',
          fontFamily: theme.typography.fontFamily.sans,
          color: themeMode === 'dark' ? '#f8fafc' : theme.colors.neutral.gray900,
        }}
      >
        {/* Left Dark Sidebar */}
        <aside
          style={{
            width: '290px',
            height: '100vh',
            backgroundColor: '#1b2234',
            color: '#94a3b8',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
            padding: '1.25rem 0',
            borderRight: '1px solid #2a3449',
            boxSizing: 'border-box',
            overscrollBehavior: 'contain',
          }}
        >
          {/* Official Brand Logo */}
          <div
            onClick={() => { setActiveNav('Overview'); setSelectedSubComponent(null); }}
            style={{ padding: '0 1.25rem 1.25rem', cursor: 'pointer' }}
          >
            <IfraLogo size={36} showText={true} textColor="#ffffff" />
          </div>

          {/* Search Input */}
          <div style={{ padding: '0 0.85rem 0.75rem' }}>
            <input
              type="text"
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 0.85rem',
                borderRadius: '6px',
                border: '1px solid #2a3449',
                backgroundColor: '#111827',
                color: '#ffffff',
                fontSize: '0.85rem',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Navigation Tree */}
          <nav
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '0 0.75rem',
              scrollBehavior: 'smooth',
              overscrollBehavior: 'contain',
            }}
          >
            <button
              onClick={() => { setActiveNav('Overview'); setSelectedSubComponent(null); }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.6rem 0.85rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: activeNav === 'Overview' && !selectedSubComponent ? '#2b364e' : 'transparent',
                color: activeNav === 'Overview' && !selectedSubComponent ? '#ffffff' : '#94a3b8',
                fontSize: '0.9rem',
                fontWeight: activeNav === 'Overview' && !selectedSubComponent ? 600 : 500,
                cursor: 'pointer',
                marginBottom: '0.5rem',
              }}
            >
              <span style={{ fontSize: '1rem' }}>📊</span>
              <span style={{ flex: 1, textAlign: 'left' }}>Overview Dashboard</span>
            </button>

            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 600, padding: '0.5rem 0.5rem', letterSpacing: '0.05em' }}>
              Component Tree
            </div>

            {categories.map((cat) => {
              const isExpanded = Boolean(expandedCategories[cat.id] || searchQuery.length > 0);
              const isCatActive = activeNav === cat.id && !selectedSubComponent;

              const filteredItems = cat.items.filter((item) =>
                item.toLowerCase().includes(searchQuery.toLowerCase()) ||
                cat.label.toLowerCase().includes(searchQuery.toLowerCase())
              );

              if (searchQuery.length > 0 && filteredItems.length === 0) return null;

              return (
                <div
                  key={cat.id}
                  ref={(el) => { categoryRefs.current[cat.id] = el; }}
                  style={{ marginBottom: '4px' }}
                >
                  <button
                    onClick={() => handleCategoryHeaderClick(cat.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      padding: '0.55rem 0.75rem',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: isCatActive ? '#2b364e' : 'transparent',
                      color: isCatActive ? '#ffffff' : '#e2e8f0',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', color: '#64748b', width: '12px' }}>
                      {isExpanded ? '▼' : '►'}
                    </span>
                    <span style={{ fontSize: '1rem' }}>{cat.icon}</span>
                    <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {cat.label}
                    </span>
                    <span style={{ fontSize: '0.72rem', backgroundColor: '#334155', color: '#e2e8f0', padding: '2px 7px', borderRadius: '9999px', fontWeight: 600 }}>
                      {cat.count}
                    </span>
                  </button>

                  {isExpanded && (
                    <div style={{ paddingLeft: '1.75rem', marginTop: '2px', display: 'flex', flexDirection: 'column', gap: '2px', borderLeft: '1px solid #2a3449', marginLeft: '14px' }}>
                      {filteredItems.map((item) => {
                        const isItemSelected = selectedSubComponent?.name === item;
                        return (
                          <button
                            key={item}
                            onClick={() => handleSubComponentClick(item, cat.label)}
                            style={{
                              width: '100%',
                              textAlign: 'left',
                              padding: '0.45rem 0.75rem',
                              borderRadius: '4px',
                              border: 'none',
                              backgroundColor: isItemSelected ? '#3b82f6' : 'transparent',
                              color: isItemSelected ? '#ffffff' : '#cbd5e1',
                              fontSize: '0.85rem',
                              fontWeight: isItemSelected ? 600 : 500,
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              transition: 'all 0.15s ease',
                            }}
                          >
                            🔹 {item}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Left Sidebar Footer User Profile Quick View */}
          <div style={{ padding: '0.85rem 1.25rem', borderTop: '1px solid #2a3449', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Avatar name="Irfan Khan" status={isLoggedIn ? 'online' : 'offline'} size="sm" />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: '#ffffff', fontSize: '0.825rem', fontWeight: 600 }}>Irfan Khan</span>
                <span style={{ color: '#64748b', fontSize: '0.7rem' }}>Frontend Developer</span>
              </div>
            </div>
            <button
              onClick={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
              title="Toggle Right Panel"
              style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '1rem' }}
            >
              ⚙️
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
          {/* Top Bar Header */}
          <header
            style={{
              height: '64px',
              backgroundColor: themeMode === 'dark' ? '#1e293b' : '#ffffff',
              borderBottom: `1px solid ${themeMode === 'dark' ? '#334155' : '#e2e8f0'}`,
              padding: '0 1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <IfraLogo size={32} showText={true} textColor={themeMode === 'dark' ? '#38bdf8' : '#0b3c4d'} />
              <span style={{ fontSize: '0.75rem', backgroundColor: '#e0e7ff', color: '#4338ca', padding: '2px 8px', borderRadius: '9999px', fontWeight: 600 }}>
                139 Components
              </span>
            </div>

            {/* Right Controls: Search, Theme Selector, Profile Menu */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {/* Theme Segmented Switcher (Light / Dark / System) */}
              <div style={{ display: 'inline-flex', backgroundColor: themeMode === 'dark' ? '#0f172a' : '#f1f5f9', padding: '3px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <button
                  onClick={() => setThemeMode('light')}
                  style={{
                    border: 'none',
                    backgroundColor: themeMode === 'light' ? '#ffffff' : 'transparent',
                    color: themeMode === 'light' ? '#0f172a' : '#64748b',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  ☀️ Light
                </button>
                <button
                  onClick={() => setThemeMode('dark')}
                  style={{
                    border: 'none',
                    backgroundColor: themeMode === 'dark' ? '#3b82f6' : 'transparent',
                    color: themeMode === 'dark' ? '#ffffff' : '#64748b',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  🌙 Dark
                </button>
                <button
                  onClick={() => setThemeMode('system')}
                  style={{
                    border: 'none',
                    backgroundColor: themeMode === 'system' ? '#6366f1' : 'transparent',
                    color: themeMode === 'system' ? '#ffffff' : '#64748b',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  💻 System
                </button>
              </div>

              {/* Profile Avatar & Dropdown Menu */}
              <div style={{ position: 'relative' }}>
                <div
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '4px 8px', borderRadius: '6px', backgroundColor: themeMode === 'dark' ? '#334155' : '#f8fafc' }}
                >
                  <Avatar name="Irfan Khan" size="sm" status={isLoggedIn ? 'online' : 'offline'} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: themeMode === 'dark' ? '#f8fafc' : '#0f172a' }}>
                    Irfan Khan
                  </span>
                  <span style={{ fontSize: '0.7rem', color: '#64748b' }}>▾</span>
                </div>

                {isProfileMenuOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '100%',
                      marginTop: '8px',
                      width: '220px',
                      backgroundColor: '#ffffff',
                      borderRadius: '10px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                      zIndex: 2000,
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ padding: '0.85rem 1rem', borderBottom: '1px solid #f1f5f9', backgroundColor: '#f8fafc' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>Irfan Khan</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>irfan.khan@ifraui.io</div>
                      <Badge variant="success" style={{ marginTop: '6px' }}>FRONTEND DEVELOPER</Badge>
                    </div>

                    <div style={{ padding: '0.35rem 0' }}>
                      <div onClick={() => { setIsProfileMenuOpen(false); alert('Navigating to View Profile'); }} style={{ padding: '8px 16px', fontSize: '0.85rem', cursor: 'pointer', color: '#334155', display: 'flex', gap: '8px' }}>
                        👤 <span>View Profile</span>
                      </div>
                      <div onClick={() => { setIsProfileMenuOpen(false); alert('Opening Account Settings'); }} style={{ padding: '8px 16px', fontSize: '0.85rem', cursor: 'pointer', color: '#334155', display: 'flex', gap: '8px' }}>
                        ⚙️ <span>Account Settings</span>
                      </div>
                      <div onClick={() => { setIsProfileMenuOpen(false); alert('Security & API Keys'); }} style={{ padding: '8px 16px', fontSize: '0.85rem', cursor: 'pointer', color: '#334155', display: 'flex', gap: '8px' }}>
                        🔑 <span>API Keys & Security</span>
                      </div>
                      <div style={{ borderTop: '1px solid #f1f5f9', margin: '4px 0' }} />
                      {isLoggedIn ? (
                        <div onClick={handleLogout} style={{ padding: '8px 16px', fontSize: '0.85rem', cursor: 'pointer', color: '#ef4444', fontWeight: 600, display: 'flex', gap: '8px' }}>
                          🚪 <span>Log Out</span>
                        </div>
                      ) : (
                        <div onClick={handleLogin} style={{ padding: '8px 16px', fontSize: '0.85rem', cursor: 'pointer', color: '#16a34a', fontWeight: 600, display: 'flex', gap: '8px' }}>
                          🔑 <span>Log In</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sidebar Toggle Button */}
              <button
                onClick={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
                style={{
                  border: '1px solid #cbd5e1',
                  backgroundColor: isRightSidebarOpen ? '#e0e7ff' : '#ffffff',
                  color: isRightSidebarOpen ? '#3730a3' : '#475569',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                ⚙️ <span>{isRightSidebarOpen ? 'Close Panel' : 'Inspect Panel'}</span>
              </button>
            </div>
          </header>

          {/* Main Content & Right Sidebar Container */}
          <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
            {/* Main View Area */}
            <main style={{ flex: 1, overflowY: 'auto', overscrollBehavior: 'contain' }}>
              {renderActiveView()}
            </main>

            {/* Right Collapsible Inspection & Settings Sidebar */}
            {isRightSidebarOpen && (
              <aside
                style={{
                  width: '280px',
                  height: '100%',
                  backgroundColor: themeMode === 'dark' ? '#1e293b' : '#ffffff',
                  borderLeft: `1px solid ${themeMode === 'dark' ? '#334155' : '#e2e8f0'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  flexShrink: 0,
                  padding: '1.25rem',
                  boxSizing: 'border-box',
                  overflowY: 'auto',
                  overscrollBehavior: 'contain',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid #e2e8f0' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem', color: themeMode === 'dark' ? '#f8fafc' : '#0f172a' }}>
                    ⚙️ Inspect & Settings
                  </span>
                  <button onClick={() => setIsRightSidebarOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>✕</button>
                </div>

                {/* Profile Card */}
                <div style={{ backgroundColor: themeMode === 'dark' ? '#0f172a' : '#f8fafc', padding: '1rem', borderRadius: '10px', marginBottom: '1.25rem', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <Avatar name="Irfan Khan" status={isLoggedIn ? 'online' : 'offline'} size="md" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: themeMode === 'dark' ? '#f8fafc' : '#0f172a' }}>Irfan Khan</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Frontend Developer</div>
                    </div>
                  </div>
                  {isLoggedIn ? (
                    <Button size="sm" variant="danger" style={{ width: '100%' }} onClick={handleLogout}>🚪 Log Out</Button>
                  ) : (
                    <Button size="sm" variant="primary" style={{ width: '100%' }} onClick={handleLogin}>🔑 Log In</Button>
                  )}
                </div>

                {/* Theme Selector */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '8px' }}>
                    Theme Preference
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <button onClick={() => setThemeMode('light')} style={{ padding: '8px 12px', borderRadius: '6px', border: `1px solid ${themeMode === 'light' ? '#4f46e5' : '#e2e8f0'}`, backgroundColor: themeMode === 'light' ? '#e0e7ff' : 'transparent', color: themeMode === 'light' ? '#3730a3' : '#475569', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>
                      ☀️ Light Theme
                    </button>
                    <button onClick={() => setThemeMode('dark')} style={{ padding: '8px 12px', borderRadius: '6px', border: `1px solid ${themeMode === 'dark' ? '#3b82f6' : '#e2e8f0'}`, backgroundColor: themeMode === 'dark' ? '#1e3a8a' : 'transparent', color: themeMode === 'dark' ? '#93c5fd' : '#475569', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>
                      🌙 Dark Theme
                    </button>
                    <button onClick={() => setThemeMode('system')} style={{ padding: '8px 12px', borderRadius: '6px', border: `1px solid ${themeMode === 'system' ? '#6366f1' : '#e2e8f0'}`, backgroundColor: themeMode === 'system' ? '#e0e7ff' : 'transparent', color: themeMode === 'system' ? '#4338ca' : '#475569', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>
                      💻 System Auto
                    </button>
                  </div>
                </div>

                {/* Quick Health Metrics */}
                <div style={{ backgroundColor: themeMode === 'dark' ? '#0f172a' : '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '8px' }}>
                    Cluster Metrics
                  </label>
                  <div style={{ fontSize: '0.8rem', color: themeMode === 'dark' ? '#cbd5e1' : '#334155', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>CPU Load:</span>
                      <strong style={{ color: '#16a34a' }}>14.2%</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Memory:</span>
                      <strong>4.2GB / 16GB</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Active Pods:</span>
                      <strong>12 Pods</strong>
                    </div>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
