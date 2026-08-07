import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiService } from '../services/apiService';
import {
  ActiveTab,
  BusinessSettings,
  Client,
  Invoice,
  ProductService,
  Project,
  TaskColumn,
  TaskPriority,
  User,
} from '../types';

interface SearchResults {
  clients: Client[];
  projects: Project[];
  invoices: Invoice[];
  products: ProductService[];
}

interface FreesworderContextType {
  // Auth & Profile
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => boolean;
  register: (name: string, email: string, pass: string) => boolean;
  forgotPassword: (email: string) => boolean;
  logout: () => void;
  updateUserProfile: (userData: Partial<User>) => void;

  // Navigation & Page Loader
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isNavigating: boolean;
  navigatingTitle: string;
  triggerPageTransition: (title?: string, action?: () => void) => void;

  // Data
  settings: BusinessSettings;
  clients: Client[];
  projects: Project[];
  invoices: Invoice[];
  products: ProductService[];

  // Selection for Detail views
  selectedClient: Client | null;
  setSelectedClient: (client: Client | null) => void;
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
  selectedInvoice: Invoice | null;
  setSelectedInvoice: (invoice: Invoice | null) => void;

  // Global Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: SearchResults;

  // Toast / Feedback
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // CRUD Actions
  updateSettings: (newSettings: Partial<BusinessSettings>) => void;
  addClient: (clientData: Omit<Client, 'id' | 'createdAt' | 'totalLtv'>) => void;
  updateClient: (id: string, data: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  importClientsCsv: (parsedClients: Omit<Client, 'id' | 'createdAt' | 'totalLtv'>[]) => void;

  addProject: (data: Omit<Project, 'id' | 'projectCode' | 'createdAt' | 'progressPercent' | 'tasks' | 'files'>) => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addTask: (projectId: string, task: { title: string; description?: string; priority: TaskPriority; columnId: TaskColumn; dueDate?: string }) => void;
  updateTask: (projectId: string, taskId: string, taskData: Partial<Task>) => void;
  deleteTask: (projectId: string, taskId: string) => void;
  moveTask: (projectId: string, taskId: string, newColumnId: TaskColumn) => void;

  addInvoice: (data: Omit<Invoice, 'id' | 'invoiceNumber' | 'createdAt' | 'pixQrCodePayload'>) => void;
  createInvoice: (data: Omit<Invoice, 'id' | 'invoiceNumber' | 'createdAt' | 'pixQrCodePayload'>) => void;
  updateInvoice: (id: string, data: Partial<Invoice>) => void;
  updateInvoiceStatus: (id: string, status: 'PENDENTE' | 'PAGO' | 'ATRASADO') => void;
  markInvoicePaid: (id: string) => void;
  deleteInvoice: (id: string) => void;

  addProductService: (item: Omit<ProductService, 'id' | 'createdAt'>) => void;
  updateProductService: (id: string, item: Partial<ProductService>) => void;
  deleteProductService: (id: string) => void;
  addProduct: (item: Omit<ProductService, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, item: Partial<ProductService>) => void;
  deleteProduct: (id: string) => void;
}

const FreesworderContext = createContext<FreesworderContextType | undefined>(undefined);

export const FreesworderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('freesworder_user');
    return saved
      ? JSON.parse(saved)
      : {
          id: 'usr-1',
          name: 'João Silva',
          email: 'joao@freesworder.com.br',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          role: 'ADMIN',
        };
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [activeTab, setActiveTabState] = useState<ActiveTab>('dashboard');

  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [navigatingTitle, setNavigatingTitle] = useState<string>('Carregando Módulo...');

  const tabTitles: Record<ActiveTab, string> = {
    dashboard: 'Painel Geral & Métricas',
    clients: 'Gestão de Clientes (CRM)',
    projects: 'Projetos & Kanban',
    invoices: 'Faturas & Cobranças PIX',
    products: 'Catálogo de Produtos & Serviços',
    settings: 'Configurações do Sistema',
  };

  const triggerPageTransition = (title?: string, action?: () => void) => {
    setNavigatingTitle(title || 'Carregando Módulo...');
    setIsNavigating(true);
    if (action) {
      action();
    }
    setTimeout(() => {
      setIsNavigating(false);
    }, 420);
  };

  const handleSetActiveTab = (tab: ActiveTab) => {
    if (tab === activeTab && !selectedClient && !selectedProject && !selectedInvoice) {
      return;
    }

    triggerPageTransition(tabTitles[tab] || 'Carregando Módulo...', () => {
      setSelectedClient(null);
      setSelectedProject(null);
      setSelectedInvoice(null);
      setActiveTabState(tab);
    });
  };

  const [settings, setSettings] = useState<BusinessSettings>(() => apiService.getSettings().data);
  const [clients, setClients] = useState<Client[]>(() => apiService.getClients().data);
  const [projects, setProjects] = useState<Project[]>(() => apiService.getProjects().data);
  const [invoices, setInvoices] = useState<Invoice[]>(() => apiService.getInvoices().data);
  const [products, setProducts] = useState<ProductService[]>(() => apiService.getProductsServices().data);

  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const login = (email: string) => {
    const loggedUser: User = {
      id: 'usr-1',
      name: 'João Silva',
      email: email || 'joao@freesworder.com.br',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'ADMIN',
    };
    setUser(loggedUser);
    setIsAuthenticated(true);
    localStorage.setItem('freesworder_user', JSON.stringify(loggedUser));
    showToast('Login realizado com sucesso! Bem-vindo de volta.');
    return true;
  };

  const register = (name: string, email: string) => {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: name || 'Novo Admin',
      email,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'ADMIN',
    };
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('freesworder_user', JSON.stringify(newUser));
    showToast('Conta criada com sucesso! Acessando portal admin.');
    return true;
  };

  const forgotPassword = (_email: string) => {
    showToast('Instruções de recuperação de senha enviadas para o seu e-mail!');
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('freesworder_user');
    showToast('Sessão encerrada com segurança.');
  };

  const updateUserProfile = (userData: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...userData };
      localStorage.setItem('freesworder_user', JSON.stringify(updated));
      return updated;
    });
    showToast('Perfil atualizado com sucesso!');
  };

  // Search filter
  const searchResults: SearchResults = React.useMemo(() => {
    if (!searchQuery.trim()) {
      return { clients: [], projects: [], invoices: [], products: [] };
    }
    const q = searchQuery.toLowerCase();
    return {
      clients: clients.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.companyName.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q)
      ),
      projects: projects.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.projectCode.toLowerCase().includes(q) ||
          p.clientName.toLowerCase().includes(q)
      ),
      invoices: invoices.filter(
        (i) =>
          i.invoiceNumber.toLowerCase().includes(q) ||
          i.clientName.toLowerCase().includes(q) ||
          i.projectName.toLowerCase().includes(q)
      ),
      products: products.filter(
        (pr) =>
          pr.name.toLowerCase().includes(q) ||
          pr.description.toLowerCase().includes(q)
      ),
    };
  }, [searchQuery, clients, projects, invoices, products]);

  // Actions
  const handleUpdateSettings = (newSettings: Partial<BusinessSettings>) => {
    const res = apiService.updateSettings(newSettings);
    setSettings(res.data);
    showToast(res.message);
  };

  const handleAddClient = (clientData: Omit<Client, 'id' | 'createdAt' | 'totalLtv'>) => {
    const res = apiService.createClient(clientData);
    setClients((prev) => [res.data, ...prev]);
    showToast(res.message);
  };

  const handleUpdateClient = (id: string, data: Partial<Client>) => {
    const res = apiService.updateClient(id, data);
    setClients((prev) => prev.map((c) => (c.id === id ? res.data : c)));
    if (selectedClient?.id === id) {
      setSelectedClient(res.data);
    }
    showToast(res.message);
  };

  const handleDeleteClient = (id: string) => {
    const res = apiService.deleteClient(id);
    setClients((prev) => prev.filter((c) => c.id !== id));
    if (selectedClient?.id === id) setSelectedClient(null);
    showToast(res.message);
  };

  const handleImportClientsCsv = (parsedClients: Omit<Client, 'id' | 'createdAt' | 'totalLtv'>[]) => {
    const res = apiService.importClientsCsv(parsedClients);
    setClients(res.data);
    showToast(res.message);
  };

  const handleAddProject = (data: Omit<Project, 'id' | 'projectCode' | 'createdAt' | 'progressPercent' | 'tasks' | 'files'>) => {
    const res = apiService.createProject(data);
    setProjects((prev) => [res.data, ...prev]);
    showToast(res.message);
  };

  const handleUpdateProject = (id: string, data: Partial<Project>) => {
    const res = apiService.updateProject(id, data);
    setProjects((prev) => prev.map((p) => (p.id === id ? res.data : p)));
    if (selectedProject?.id === id) setSelectedProject(res.data);
    showToast(res.message);
  };

  const handleDeleteProject = (id: string) => {
    const res = apiService.deleteProject(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (selectedProject?.id === id) setSelectedProject(null);
    showToast(res.message);
  };

  const handleAddTask = (
    projectId: string,
    task: { title: string; description?: string; priority: TaskPriority; columnId: TaskColumn; dueDate?: string }
  ) => {
    const res = apiService.createTask(projectId, {
      ...task,
      assigneeAvatar: settings.adminAvatarUrl,
    });
    setProjects((prev) => prev.map((p) => (p.id === projectId ? res.data : p)));
    if (selectedProject?.id === projectId) setSelectedProject(res.data);
    showToast('Nova tarefa adicionada ao Kanban');
  };

  const handleUpdateTask = (projectId: string, taskId: string, taskData: Partial<Task>) => {
    const res = apiService.updateTask(projectId, taskId, taskData);
    setProjects((prev) => prev.map((p) => (p.id === projectId ? res.data : p)));
    if (selectedProject?.id === projectId) setSelectedProject(res.data);
    showToast(res.message);
  };

  const handleDeleteTask = (projectId: string, taskId: string) => {
    const res = apiService.deleteTask(projectId, taskId);
    setProjects((prev) => prev.map((p) => (p.id === projectId ? res.data : p)));
    if (selectedProject?.id === projectId) setSelectedProject(res.data);
    showToast(res.message);
  };

  const handleMoveTask = (projectId: string, taskId: string, newColumnId: TaskColumn) => {
    const res = apiService.moveTask(projectId, taskId, newColumnId);
    setProjects((prev) => prev.map((p) => (p.id === projectId ? res.data : p)));
    if (selectedProject?.id === projectId) setSelectedProject(res.data);
  };

  const handleAddInvoice = (data: Omit<Invoice, 'id' | 'invoiceNumber' | 'createdAt' | 'pixQrCodePayload'>) => {
    const res = apiService.createInvoice(data);
    setInvoices((prev) => [res.data, ...prev]);
    showToast(res.message);
  };

  const handleUpdateInvoice = (id: string, data: Partial<Invoice>) => {
    const res = apiService.updateInvoice(id, data);
    setInvoices((prev) => prev.map((i) => (i.id === id ? res.data : i)));
    if (selectedInvoice?.id === id) setSelectedInvoice(res.data);
    showToast(res.message);
  };

  const handleUpdateInvoiceStatus = (id: string, status: 'PENDENTE' | 'PAGO' | 'ATRASADO') => {
    const res = apiService.updateInvoiceStatus(id, status);
    setInvoices((prev) => prev.map((i) => (i.id === id ? res.data : i)));
    if (selectedInvoice?.id === id) setSelectedInvoice(res.data);
    showToast(res.message);
  };

  const handleMarkInvoicePaid = (id: string) => {
    handleUpdateInvoiceStatus(id, 'PAGO');
  };

  const handleDeleteInvoice = (id: string) => {
    const res = apiService.deleteInvoice(id);
    setInvoices((prev) => prev.filter((i) => i.id !== id));
    if (selectedInvoice?.id === id) setSelectedInvoice(null);
    showToast(res.message);
  };

  const handleAddProductService = (item: Omit<ProductService, 'id' | 'createdAt'>) => {
    const res = apiService.createProductService(item);
    setProducts((prev) => [res.data, ...prev]);
    showToast(res.message);
  };

  const handleUpdateProductService = (id: string, item: Partial<ProductService>) => {
    const res = apiService.updateProductService(id, item);
    setProducts((prev) => prev.map((p) => (p.id === id ? res.data : p)));
    showToast(res.message);
  };

  const handleDeleteProductService = (id: string) => {
    const res = apiService.deleteProductService(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(res.message);
  };

  return (
    <FreesworderContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        register,
        forgotPassword,
        logout,
        updateUserProfile,
        activeTab,
        setActiveTab: handleSetActiveTab,
        isNavigating,
        navigatingTitle,
        triggerPageTransition,
        settings,
        clients,
        projects,
        invoices,
        products,
        selectedClient,
        setSelectedClient,
        selectedProject,
        setSelectedProject,
        selectedInvoice,
        setSelectedInvoice,
        searchQuery,
        setSearchQuery,
        searchResults,
        toastMessage,
        showToast,
        updateSettings: handleUpdateSettings,
        addClient: handleAddClient,
        updateClient: handleUpdateClient,
        deleteClient: handleDeleteClient,
        importClientsCsv: handleImportClientsCsv,
        addProject: handleAddProject,
        updateProject: handleUpdateProject,
        deleteProject: handleDeleteProject,
        addTask: handleAddTask,
        updateTask: handleUpdateTask,
        deleteTask: handleDeleteTask,
        moveTask: handleMoveTask,
        addInvoice: handleAddInvoice,
        createInvoice: handleAddInvoice,
        updateInvoice: handleUpdateInvoice,
        updateInvoiceStatus: handleUpdateInvoiceStatus,
        markInvoicePaid: handleMarkInvoicePaid,
        deleteInvoice: handleDeleteInvoice,
        addProductService: handleAddProductService,
        updateProductService: handleUpdateProductService,
        deleteProductService: handleDeleteProductService,
        addProduct: handleAddProductService,
        updateProduct: handleUpdateProductService,
        deleteProduct: handleDeleteProductService,
      }}
    >
      {children}
    </FreesworderContext.Provider>
  );
};

export const useFreesworder = () => {
  const context = useContext(FreesworderContext);
  if (!context) {
    throw new Error('useFreesworder deve ser usado dentro de FreesworderProvider');
  }
  return context;
};
