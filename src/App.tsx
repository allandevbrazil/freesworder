import React from 'react';
import { AuthLayout } from './components/auth/AuthLayout';
import { ClientsView } from './components/clients/ClientsView';
import { DashboardView } from './components/dashboard/DashboardView';
import { InvoicesView } from './components/invoices/InvoicesView';
import { Header } from './components/layout/Header';
import { PageTransitionLoader } from './components/layout/PageTransitionLoader';
import { Sidebar } from './components/layout/Sidebar';
import { ProductsView } from './components/products/ProductsView';
import { ProjectsView } from './components/projects/ProjectsView';
import { SettingsView } from './components/settings/SettingsView';
import { FreesworderProvider, useFreesworder } from './context/FreesworderContext';

const AppContent: React.FC = () => {
  const { isAuthenticated, activeTab, isNavigating, navigatingTitle } = useFreesworder();

  if (!isAuthenticated) {
    return <AuthLayout />;
  }

  return (
    <div id="app-container" class="min-h-screen bg-[#f8f9ff] flex text-slate-800 font-sans antialiased">
      {/* Creative Page Transition Loader */}
      <PageTransitionLoader isVisible={isNavigating} title={navigatingTitle} />

      {/* Deep Navy Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div class="flex-1 flex flex-col min-w-0 min-h-screen">
        <Header />

        <main id="main-content-body" class="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'clients' && <ClientsView />}
          {activeTab === 'projects' && <ProjectsView />}
          {activeTab === 'invoices' && <InvoicesView />}
          {activeTab === 'products' && <ProductsView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
};

export function App() {
  return (
    <FreesworderProvider>
      <AppContent />
    </FreesworderProvider>
  );
}

export default App;
