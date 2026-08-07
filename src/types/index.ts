export type ApiResponse<T> = {
  message: string;
  status: 'success' | 'error';
  data: T;
  code_response: number;
};

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: string;
}

export interface Address {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Client {
  id: string;
  name: string;
  contactName: string;
  companyName: string;
  cnpjCpf: string;
  email: string;
  phone: string;
  avatarUrl: string;
  address: Address;
  status: 'ATIVO' | 'INATIVO';
  totalLtv: number;
  notes?: string;
  createdAt: string;
}

export type TaskPriority = 'BAIXA' | 'MEDIA' | 'ALTA';
export type TaskColumn = 'backlog' | 'refinement' | 'development' | 'developed' | 'homologation' | 'production';

export interface Task {
  id: string;
  projectId: string;
  taskNumber: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  columnId: TaskColumn;
  dueDate?: string;
  assigneeAvatar?: string;
  createdAt: string;
}

export interface ProjectFile {
  id: string;
  name: string;
  url: string;
  size: string;
  uploadedAt: string;
}

export type ProjectStatus = 'EM_ANDAMENTO' | 'CONCLUIDO' | 'ATRASADO' | 'CANCELADO';

export interface Project {
  id: string;
  projectCode: string;
  clientId: string;
  clientName: string;
  clientAvatar?: string;
  name: string;
  description: string;
  coverUrl: string;
  startDate: string;
  endDate: string;
  status: ProjectStatus;
  totalValue: number;
  progressPercent: number;
  tasks: Task[];
  files: ProjectFile[];
  createdAt: string;
}

export type ProductType = 'PRODUTO' | 'SERVICO';
export type ServiceUnit = 'HORA' | 'PROJETO' | 'MES' | 'UNIDADE';
export type ProductCategory = 'PRODUTO' | 'SERVICO';

export interface ProductService {
  id: string;
  name: string;
  description: string;
  type?: ProductType;
  category: string;
  defaultPrice: number;
  unit: string; // ex: 'hora', 'unidade', 'projeto'
  status?: string;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  productServiceId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export type BillingType = 'HORAS' | 'TOTAL';
export type InvoiceStatus = 'PENDENTE' | 'PAGO' | 'ATRASADO';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  clientCnpj: string;
  clientAddress: string;
  projectId: string;
  projectName: string;
  billingType: BillingType;
  items: InvoiceItem[];
  subtotal: number;
  discount: number;
  lateInterestRate: number;
  lateInterestAmount: number;
  total: number;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  pixKey: string;
  pixQrCodePayload: string;
  notes?: string;
  createdAt: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface BusinessSettings {
  logoUrl: string;
  brandPrimaryColor: string;
  companyName: string;
  legalAddress: Address;
  websiteUrl: string;
  contactEmail: string;
  whatsappPhone: string;
  socialLinks: SocialLink[];
  defaultLateInterestRate: number;
  defaultDiscount: number;
  adminName: string;
  adminEmail: string;
  adminAvatarUrl: string;
}

export interface DashboardStats {
  activeProjectsCount: number;
  activeProjectsGrowth: string;
  pendingInvoicesValue: number;
  pendingInvoicesCount: number;
  paidInvoicesThisMonth: number;
  paidInvoicesGrowth: string;
  monthlyGoal: number;
  remainingForGoal: number;
}

export type ActiveTab = 'dashboard' | 'clients' | 'projects' | 'invoices' | 'products' | 'settings';
