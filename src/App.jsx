import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import TemplateSelector from './components/TemplateSelector';
import CertificateWorkspace from './components/CertificateWorkspace';
import MailHistory from './components/MailHistory';
import SavedDocumentsModal from './components/SavedDocumentsModal';
import { CERTIFICATE_TEMPLATES } from './data/templates';
import CertificateEmbedViewer from './components/CertificateEmbedViewer';
import './App.css';

export default function App() {
  // Check if opened as an embedded viewer via query params
  const isEmbed = typeof window !== 'undefined' && (() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('embed') === 'true' || params.has('id') || params.has('code');
  })();

  // Current screen state: 'login' | 'select' | 'workspace' | 'mail-history'
  const [currentView, setCurrentView] = useState('login');
  const [previousView, setPreviousView] = useState('select');
  const [selectedTemplate, setSelectedTemplate] = useState(CERTIFICATE_TEMPLATES[0]);
  const [savedItemData, setSavedItemData] = useState(null);
  const [workspaceKey, setWorkspaceKey] = useState(0);
  const [showSavedModal, setShowSavedModal] = useState(false);

  // Check persisted login status
  useEffect(() => {
    if (isEmbed) return;
    const isLoggedIn = sessionStorage.getItem('cert_auth_logged_in');
    if (isLoggedIn === 'true') {
      setCurrentView('select');
    }
  }, [isEmbed]);

  if (isEmbed) {
    return <CertificateEmbedViewer />;
  }

  const handleLoginSuccess = () => {
    sessionStorage.setItem('cert_auth_logged_in', 'true');
    setCurrentView('select');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('cert_auth_logged_in');
    setCurrentView('login');
  };

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
    setSavedItemData(null);
    setWorkspaceKey((k) => k + 1);
    setCurrentView('workspace');
  };

  const handleLoadSavedItem = (item) => {
    const targetId = item._kind === 'letter' ? item.templateId : item.templateType;
    const found =
      CERTIFICATE_TEMPLATES.find((t) => t.id === targetId) || CERTIFICATE_TEMPLATES[0];
    setSelectedTemplate(found);
    setSavedItemData(item);
    setWorkspaceKey((k) => k + 1);
    setShowSavedModal(false);
    setCurrentView('workspace');
  };

  const handleBackToTemplates = () => {
    setCurrentView('select');
  };

  const handleOpenMailHistory = () => {
    setPreviousView(currentView === 'workspace' ? 'workspace' : 'select');
    setCurrentView('mail-history');
  };

  const handleBackFromMailHistory = () => {
    setCurrentView(previousView);
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans">
      {currentView === 'login' && (
        <LoginScreen onLoginSuccess={handleLoginSuccess} />
      )}

      {currentView === 'select' && (
        <TemplateSelector
          onSelectTemplate={handleSelectTemplate}
          onOpenMailHistory={handleOpenMailHistory}
          onOpenSaved={() => setShowSavedModal(true)}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'workspace' && (
        <CertificateWorkspace
          key={`${selectedTemplate.id}-${workspaceKey}`}
          template={selectedTemplate}
          initialData={savedItemData}
          onBack={handleBackToTemplates}
          onOpenMailHistory={handleOpenMailHistory}
          onOpenSaved={() => setShowSavedModal(true)}
        />
      )}

      {currentView === 'mail-history' && (
        <MailHistory onBack={handleBackFromMailHistory} />
      )}

      <SavedDocumentsModal
        isOpen={showSavedModal}
        onClose={() => setShowSavedModal(false)}
        onLoadItem={handleLoadSavedItem}
      />
    </div>
  );
}
