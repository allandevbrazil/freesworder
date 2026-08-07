import { Client, Invoice, Project } from '../types';

export function cleanPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10 || digits.length === 11) {
    return `55${digits}`;
  }
  return digits;
}

export function generateClientWhatsappUrl(client: Client, customMessage?: string): string {
  const phone = cleanPhoneNumber(client.phone);
  const text = customMessage || `Olá ${client.contactName}, tudo bem? Aqui é do atendimento Freesworder!`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function generateInvoiceWhatsappUrl(invoice: Invoice, clientPhone: string): string {
  const phone = cleanPhoneNumber(clientPhone);
  const text = `Olá! Segue o link para acesso e pagamento da sua Fatura *${invoice.invoiceNumber}* referente ao projeto *${invoice.projectName}*.
  
*Valor Total:* R$ ${invoice.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
*Vencimento:* ${invoice.dueDate}
*Chave PIX:* ${invoice.pixKey}

Qualquer dúvida estou à disposição!`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function generateProjectStatusWhatsappUrl(project: Project, clientPhone: string): string {
  const phone = cleanPhoneNumber(clientPhone);
  const text = `Olá! Passando para atualizar sobre o progresso do projeto *${project.name}*.
  
*Status Atual:* ${project.status.replace('_', ' ')}
*Progresso:* ${project.progressPercent}%
*Previsão de Entrega:* ${project.endDate}

Qualquer dúvida fico à disposição!`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
