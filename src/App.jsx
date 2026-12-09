import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import TemplateSelector from './components/TemplateSelector';
import CertificateWorkspace from './components/CertificateWorkspace';
import { CERTIFICATE_TEMPLATES } from './data/templates';
import CertificateEmbedViewer from './components/CertificateEmbedViewer';
import './App.css';

export default function App() {
  // Check if opened as an embedded viewer via query params
  const isEmbed = typeof window !== 'undefined' && (() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('embed') === 'true' || params.has('id') || params.has('code');
  })();

  // Current screen state: 'login' | 'select' | 'workspace'
  const [currentView, setCurrentView] = useState('login');
  const [selectedTemplate, setSelectedTemplate] = useState(CERTIFICATE_TEMPLATES[0]);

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
    setCurrentView('workspace');
  };

  const handleBackToTemplates = () => {
    setCurrentView('select');
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans">
      {currentView === 'login' && (
        <LoginScreen onLoginSuccess={handleLoginSuccess} />
      )}

      {currentView === 'select' && (
        <TemplateSelector
          onSelectTemplate={handleSelectTemplate}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'workspace' && (
        <CertificateWorkspace
          template={selectedTemplate}
          onBack={handleBackToTemplates}
        />
      )}
    </div>
  );
}
