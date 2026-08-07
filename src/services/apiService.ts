import {
  initialBusinessSettings,
  initialClients,
  initialInvoices,
  initialProductsServices,
  initialProjects,
} from '../mocks/initialData';
import {
  ApiResponse,
  BusinessSettings,
  Client,
  Invoice,
  ProductService,
  Project,
  Task,
  TaskColumn,
} from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'freesworder_settings',
  CLIENTS: 'freesworder_clients',
  PROJECTS: 'freesworder_projects',
  INVOICES: 'freesworder_invoices',
  PRODUCTS: 'freesworder_products',
  AUTH: 'freesworder_auth',
};

// Helper for localStorage persistence with fallback
function getStoredItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
}

function setStoredItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving to localStorage', e);
  }
}

export const apiService = {
  // Business Settings
  getSettings(): ApiResponse<BusinessSettings> {
    const data = getStoredItem(STORAGE_KEYS.SETTINGS, initialBusinessSettings);
    return {
      message: 'Configurações carregadas com sucesso',
      status: 'success',
      data,
      code_response: 200,
    };
  },

  updateSettings(settings: Partial<BusinessSettings>): ApiResponse<BusinessSettings> {
    const current = getStoredItem(STORAGE_KEYS.SETTINGS, initialBusinessSettings);
    const updated = { ...current, ...settings };
    setStoredItem(STORAGE_KEYS.SETTINGS, updated);
    return {
      message: 'Configurações salvas com sucesso',
      status: 'success',
      data: updated,
      code_response: 200,
    };
  },

  // Clients
  getClients(): ApiResponse<Client[]> {
    const data = getStoredItem(STORAGE_KEYS.CLIENTS, initialClients);
    return {
      message: 'Lista de clientes obtida com sucesso',
      status: 'success',
      data,
      code_response: 200,
    };
  },

  createClient(clientData: Omit<Client, 'id' | 'createdAt' | 'totalLtv'>): ApiResponse<Client> {
    const clients = getStoredItem(STORAGE_KEYS.CLIENTS, initialClients);
    const newClient: Client = {
      ...clientData,
      id: `cli-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      totalLtv: 0,
    };
    const updated = [newClient, ...clients];
    setStoredItem(STORAGE_KEYS.CLIENTS, updated);
    return {
      message: 'Cliente cadastrado com sucesso',
      status: 'success',
      data: newClient,
      code_response: 201,
    };
  },

  updateClient(id: string, clientData: Partial<Client>): ApiResponse<Client> {
    const clients = getStoredItem(STORAGE_KEYS.CLIENTS, initialClients);
    let updatedClient: Client | null = null;
    const updated = clients.map((c) => {
      if (c.id === id) {
        updatedClient = { ...c, ...clientData };
        return updatedClient;
      }
      return c;
    });
    setStoredItem(STORAGE_KEYS.CLIENTS, updated);
    return {
      message: 'Cliente atualizado com sucesso',
      status: 'success',
      data: updatedClient || clients[0],
      code_response: 200,
    };
  },

  deleteClient(id: string): ApiResponse<{ id: string }> {
    const clients = getStoredItem(STORAGE_KEYS.CLIENTS, initialClients);
    const updated = clients.filter((c) => c.id !== id);
    setStoredItem(STORAGE_KEYS.CLIENTS, updated);
    return {
      message: 'Cliente removido com sucesso',
      status: 'success',
      data: { id },
      code_response: 200,
    };
  },

  importClientsCsv(parsedCsvClients: Omit<Client, 'id' | 'createdAt' | 'totalLtv'>[]): ApiResponse<Client[]> {
    const clients = getStoredItem(STORAGE_KEYS.CLIENTS, initialClients);
    const newClients: Client[] = parsedCsvClients.map((item, idx) => ({
      ...item,
      id: `cli-csv-${Date.now()}-${idx}`,
      createdAt: new Date().toISOString().split('T')[0],
      totalLtv: 0,
    }));
    const updated = [...newClients, ...clients];
    setStoredItem(STORAGE_KEYS.CLIENTS, updated);
    return {
      message: `${newClients.length} clientes importados com sucesso`,
      status: 'success',
      data: updated,
      code_response: 200,
    };
  },

  // Projects
  getProjects(): ApiResponse<Project[]> {
    const data = getStoredItem(STORAGE_KEYS.PROJECTS, initialProjects);
    return {
      message: 'Lista de projetos obtida com sucesso',
      status: 'success',
      data,
      code_response: 200,
    };
  },

  createProject(projectData: Omit<Project, 'id' | 'projectCode' | 'createdAt' | 'progressPercent' | 'tasks' | 'files'>): ApiResponse<Project> {
    const projects = getStoredItem(STORAGE_KEYS.PROJECTS, initialProjects);
    const codeNum = projects.length + 90;
    const newProject: Project = {
      ...projectData,
      id: `prj-${Date.now()}`,
      projectCode: `PRJ-${codeNum}`,
      progressPercent: 0,
      tasks: [],
      files: [],
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newProject, ...projects];
    setStoredItem(STORAGE_KEYS.PROJECTS, updated);
    return {
      message: 'Projeto criado com sucesso',
      status: 'success',
      data: newProject,
      code_response: 201,
    };
  },

  updateProject(id: string, projectData: Partial<Project>): ApiResponse<Project> {
    const projects = getStoredItem(STORAGE_KEYS.PROJECTS, initialProjects);
    let updatedProject: Project | null = null;
    const updated = projects.map((p) => {
      if (p.id === id) {
        updatedProject = { ...p, ...projectData };
        return updatedProject;
      }
      return p;
    });
    setStoredItem(STORAGE_KEYS.PROJECTS, updated);
    return {
      message: 'Projeto atualizado com sucesso',
      status: 'success',
      data: updatedProject || projects[0],
      code_response: 200,
    };
  },

  deleteProject(id: string): ApiResponse<{ id: string }> {
    const projects = getStoredItem(STORAGE_KEYS.PROJECTS, initialProjects);
    const updated = projects.filter((p) => p.id !== id);
    setStoredItem(STORAGE_KEYS.PROJECTS, updated);
    return {
      message: 'Projeto excluído com sucesso',
      status: 'success',
      data: { id },
      code_response: 200,
    };
  },

  // Project Tasks (Kanban / Scrum)
  createTask(projectId: string, taskData: Omit<Task, 'id' | 'projectId' | 'taskNumber' | 'createdAt'>): ApiResponse<Project> {
    const projects = getStoredItem(STORAGE_KEYS.PROJECTS, initialProjects);
    let targetProject: Project | null = null;
    const updated = projects.map((p) => {
      if (p.id === projectId) {
        const taskNum = `#${p.tasks.length + 101}`;
        const newTask: Task = {
          ...taskData,
          id: `tsk-${Date.now()}`,
          projectId,
          taskNumber: taskNum,
          createdAt: new Date().toISOString().split('T')[0],
        };
        const tasks = [...p.tasks, newTask];
        targetProject = { ...p, tasks };
        return targetProject;
      }
      return p;
    });
    setStoredItem(STORAGE_KEYS.PROJECTS, updated);
    return {
      message: 'Tarefa adicionada ao Kanban',
      status: 'success',
      data: targetProject || projects[0],
      code_response: 201,
    };
  },

  moveTask(projectId: string, taskId: string, newColumnId: TaskColumn): ApiResponse<Project> {
    const projects = getStoredItem(STORAGE_KEYS.PROJECTS, initialProjects);
    let targetProject: Project | null = null;
    const updated = projects.map((p) => {
      if (p.id === projectId) {
        const tasks = p.tasks.map((t) => (t.id === taskId ? { ...t, columnId: newColumnId } : t));
        targetProject = { ...p, tasks };
        return targetProject;
      }
      return p;
    });
    setStoredItem(STORAGE_KEYS.PROJECTS, updated);
    return {
      message: 'Coluna da tarefa atualizada',
      status: 'success',
      data: targetProject || projects[0],
      code_response: 200,
    };
  },

  updateTask(projectId: string, taskId: string, taskData: Partial<Task>): ApiResponse<Project> {
    const projects = getStoredItem(STORAGE_KEYS.PROJECTS, initialProjects);
    let targetProject: Project | null = null;
    const updated = projects.map((p) => {
      if (p.id === projectId) {
        const tasks = p.tasks.map((t) => (t.id === taskId ? { ...t, ...taskData } : t));
        targetProject = { ...p, tasks };
        return targetProject;
      }
      return p;
    });
    setStoredItem(STORAGE_KEYS.PROJECTS, updated);
    return {
      message: 'Tarefa atualizada com sucesso',
      status: 'success',
      data: targetProject || projects[0],
      code_response: 200,
    };
  },

  deleteTask(projectId: string, taskId: string): ApiResponse<Project> {
    const projects = getStoredItem(STORAGE_KEYS.PROJECTS, initialProjects);
    let targetProject: Project | null = null;
    const updated = projects.map((p) => {
      if (p.id === projectId) {
        const tasks = p.tasks.filter((t) => t.id !== taskId);
        targetProject = { ...p, tasks };
        return targetProject;
      }
      return p;
    });
    setStoredItem(STORAGE_KEYS.PROJECTS, updated);
    return {
      message: 'Tarefa excluída do Kanban',
      status: 'success',
      data: targetProject || projects[0],
      code_response: 200,
    };
  },

  // Invoices
  getInvoices(): ApiResponse<Invoice[]> {
    const data = getStoredItem(STORAGE_KEYS.INVOICES, initialInvoices);
    return {
      message: 'Lista de faturas obtida com sucesso',
      status: 'success',
      data,
      code_response: 200,
    };
  },

  createInvoice(invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'createdAt' | 'pixQrCodePayload'>): ApiResponse<Invoice> {
    const invoices = getStoredItem(STORAGE_KEYS.INVOICES, initialInvoices);
    const invNumber = `FAT-2024-0${invoices.length + 90}`;
    const newInvoice: Invoice = {
      ...invoiceData,
      id: `inv-${Date.now()}`,
      invoiceNumber: invNumber,
      pixQrCodePayload: `00020126580014br.gov.bcb.pix0136${invoiceData.pixKey.replace(/\D/g, '')}5204000053039865404${invoiceData.total.toFixed(2)}5802BR5920Freesworder Solution6009Sao Paulo62070503***6304FB90`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newInvoice, ...invoices];
    setStoredItem(STORAGE_KEYS.INVOICES, updated);
    return {
      message: 'Fatura gerada com sucesso',
      status: 'success',
      data: newInvoice,
      code_response: 201,
    };
  },

  updateInvoice(id: string, invoiceData: Partial<Invoice>): ApiResponse<Invoice> {
    const invoices = getStoredItem(STORAGE_KEYS.INVOICES, initialInvoices);
    let updatedInvoice: Invoice | null = null;
    const updated = invoices.map((i) => {
      if (i.id === id) {
        updatedInvoice = { ...i, ...invoiceData };
        return updatedInvoice;
      }
      return i;
    });
    setStoredItem(STORAGE_KEYS.INVOICES, updated);
    return {
      message: 'Fatura atualizada com sucesso',
      status: 'success',
      data: updatedInvoice || invoices[0],
      code_response: 200,
    };
  },

  updateInvoiceStatus(id: string, status: 'PENDENTE' | 'PAGO' | 'ATRASADO'): ApiResponse<Invoice> {
    const invoices = getStoredItem(STORAGE_KEYS.INVOICES, initialInvoices);
    let updatedInvoice: Invoice | null = null;
    const updated = invoices.map((i) => {
      if (i.id === id) {
        updatedInvoice = { ...i, status };
        return updatedInvoice;
      }
      return i;
    });
    setStoredItem(STORAGE_KEYS.INVOICES, updated);
    return {
      message: `Status da fatura alterado para ${status}`,
      status: 'success',
      data: updatedInvoice || invoices[0],
      code_response: 200,
    };
  },

  deleteInvoice(id: string): ApiResponse<{ id: string }> {
    const invoices = getStoredItem(STORAGE_KEYS.INVOICES, initialInvoices);
    const updated = invoices.filter((i) => i.id !== id);
    setStoredItem(STORAGE_KEYS.INVOICES, updated);
    return {
      message: 'Fatura excluída com sucesso',
      status: 'success',
      data: { id },
      code_response: 200,
    };
  },

  // Products & Services
  getProductsServices(): ApiResponse<ProductService[]> {
    const data = getStoredItem(STORAGE_KEYS.PRODUCTS, initialProductsServices);
    return {
      message: 'Produtos e serviços carregados com sucesso',
      status: 'success',
      data,
      code_response: 200,
    };
  },

  createProductService(item: Omit<ProductService, 'id' | 'createdAt'>): ApiResponse<ProductService> {
    const list = getStoredItem(STORAGE_KEYS.PRODUCTS, initialProductsServices);
    const newItem: ProductService = {
      ...item,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newItem, ...list];
    setStoredItem(STORAGE_KEYS.PRODUCTS, updated);
    return {
      message: 'Item criado com sucesso',
      status: 'success',
      data: newItem,
      code_response: 201,
    };
  },

  updateProductService(id: string, item: Partial<ProductService>): ApiResponse<ProductService> {
    const list = getStoredItem(STORAGE_KEYS.PRODUCTS, initialProductsServices);
    let updatedItem: ProductService | null = null;
    const updated = list.map((p) => {
      if (p.id === id) {
        updatedItem = { ...p, ...item };
        return updatedItem;
      }
      return p;
    });
    setStoredItem(STORAGE_KEYS.PRODUCTS, updated);
    return {
      message: 'Item atualizado com sucesso',
      status: 'success',
      data: updatedItem || list[0],
      code_response: 200,
    };
  },

  deleteProductService(id: string): ApiResponse<{ id: string }> {
    const list = getStoredItem(STORAGE_KEYS.PRODUCTS, initialProductsServices);
    const updated = list.filter((p) => p.id !== id);
    setStoredItem(STORAGE_KEYS.PRODUCTS, updated);
    return {
      message: 'Item excluído com sucesso',
      status: 'success',
      data: { id },
      code_response: 200,
    };
  },
};
