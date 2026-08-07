import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Edit2,
  Printer,
  QrCode,
  Send,
  Trash2,
} from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { Invoice } from '../../types';
import { generatePixPayload, generatePixQrCodeDataUrl } from '../../utils/qrCodeGenerator';
import { generateInvoiceWhatsappUrl } from '../../utils/whatsappHelper';
import { InvoiceModal } from './InvoiceModal';

interface InvoiceDetailViewProps {
  invoice: Invoice;
  onBack: () => void;
}

export const InvoiceDetailView: React.FC<InvoiceDetailViewProps> = ({ invoice, onBack }) => {
  const { settings, markInvoicePaid, updateInvoice, deleteInvoice } = useFreesworder();
  const [copied, setCopied] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const pixPayload = generatePixPayload({
    pixKey: invoice.pixKey || 'joao@freesworder.com.br',
    merchantName: settings.companyName || 'Freesworder',
    merchantCity: settings.legalAddress?.city || 'Sao Paulo',
    amount: invoice.total,
    txid: invoice.invoiceNumber.replace(/[^A-Za-z0-9]/g, ''),
  });

  const qrCodeUrl = generatePixQrCodeDataUrl(pixPayload);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="invoice-detail-view" class="space-y-6 pb-12">
      {/* Action Header - Hidden during print */}
      <div class="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={onBack}
            class="text-xs text-slate-500 hover:text-slate-900 flex items-center space-x-1 mb-1 font-semibold"
          >
            <ArrowLeft class="w-3.5 h-3.5" />
            <span>Voltar para Faturas</span>
          </button>
          <div class="flex items-center space-x-3">
            <h2 class="text-2xl font-bold text-slate-900 tracking-tight">
              Fatura {invoice.invoiceNumber}
            </h2>
            <span
              class={`text-xs font-bold px-2.5 py-1 rounded-full uppercase ${
                invoice.status === 'PAGO'
                  ? 'bg-emerald-100 text-emerald-800'
                  : invoice.status === 'ATRASADO'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {invoice.status}
            </span>
          </div>
        </div>

        <div class="flex items-center space-x-3">
          {invoice.status !== 'PAGO' && (
            <button
              onClick={() => markInvoicePaid(invoice.id)}
              class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-2xs"
            >
              Marcar como Pago
            </button>
          )}

          <button
            onClick={() => setIsEditModalOpen(true)}
            class="px-3 py-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg flex items-center space-x-1 shadow-2xs"
          >
            <Edit2 class="w-3.5 h-3.5 text-slate-600" />
            <span>Editar</span>
          </button>

          <button
            onClick={() => {
              if (confirm(`Excluir a fatura ${invoice.invoiceNumber}?`)) {
                deleteInvoice(invoice.id);
                onBack();
              }
            }}
            class="px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold rounded-lg flex items-center space-x-1 border border-red-200"
          >
            <Trash2 class="w-3.5 h-3.5" />
            <span>Excluir</span>
          </button>

          <a
            href={generateInvoiceWhatsappUrl(invoice, invoice.clientPhone || '+5511999999999')}
            target="_blank"
            rel="noopener noreferrer"
            class="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-lg border border-emerald-200 flex items-center space-x-1.5"
          >
            <Send class="w-3.5 h-3.5 text-emerald-600" />
            <span>Enviar no WhatsApp</span>
          </a>

          <button
            onClick={handlePrint}
            class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg flex items-center space-x-1.5 shadow-xs"
          >
            <Printer class="w-3.5 h-3.5" />
            <span>Imprimir PDF</span>
          </button>
        </div>
      </div>

      {/* Invoice Printable Card Container */}
      <div
        id="printable-invoice"
        class="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-8 md:p-12 space-y-8 max-w-4xl mx-auto"
      >
        {/* Top Header Row */}
        <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-8 gap-4">
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 rounded-xl bg-[#0b1c30] flex items-center justify-center p-2 text-white font-extrabold text-xl shadow-md">
              FS
            </div>
            <div>
              <h1 class="text-xl font-bold text-slate-900">{settings.companyName || 'Freesworder Admin'}</h1>
              <p class="text-xs text-slate-500">{settings.tagline || 'Serviços Profissionais de Tecnologia & Design'}</p>
            </div>
          </div>

          <div class="text-left sm:text-right">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">FATURA DE COBRANÇA</span>
            <span class="text-xl font-extrabold font-mono text-slate-900">{invoice.invoiceNumber}</span>
            <p class="text-xs text-slate-500 mt-1">Data de Emissão: {invoice.issueDate}</p>
            <p class="text-xs font-semibold text-red-600">Vencimento: {invoice.dueDate}</p>
          </div>
        </div>

        {/* Addresses Grid */}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
          {/* Issuer Info */}
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <span class="text-[10px] font-bold uppercase text-slate-400 block mb-1">EMISSOR / PRESTADOR</span>
            <p class="font-bold text-slate-900">{settings.companyName}</p>
            <p class="text-slate-600">CNPJ: {settings.cnpjCpf || '12.345.678/0001-90'}</p>
            <p class="text-slate-600">{settings.legalAddress?.street || 'Av. Paulista'}, {settings.legalAddress?.number || '1000'}</p>
            <p class="text-slate-600">{settings.legalAddress?.city || 'São Paulo'} - {settings.legalAddress?.state || 'SP'}</p>
            <p class="text-slate-600">{settings.contactEmail || 'atendimento@freesworder.com.br'}</p>
          </div>

          {/* Client Receiver Info */}
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <span class="text-[10px] font-bold uppercase text-slate-400 block mb-1">TOMADOR / CLIENTE</span>
            <p class="font-bold text-slate-900">{invoice.clientName}</p>
            {invoice.clientCnpj && <p class="text-slate-600">CNPJ/CPF: {invoice.clientCnpj}</p>}
            <p class="text-slate-600">{invoice.clientAddress || 'São Paulo - SP'}</p>
            <p class="text-slate-600">{invoice.clientEmail}</p>
            <p class="text-slate-600">Projeto: {invoice.projectName}</p>
          </div>
        </div>

        {/* Items Table */}
        <div class="overflow-x-auto rounded-xl border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-[10px] text-slate-500">
              <tr>
                <th class="py-3 px-4">Item / Descrição do Serviço</th>
                <th class="py-3 px-4 text-center">Qtd / Horas</th>
                <th class="py-3 px-4 text-right">Valor Unitário</th>
                <th class="py-3 px-4 text-right">Total Item</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              {invoice.items.map((item) => (
                <tr key={item.id} class="hover:bg-slate-50/50">
                  <td class="py-3.5 px-4 font-semibold text-slate-900">{item.description}</td>
                  <td class="py-3.5 px-4 text-center font-mono text-slate-600">{item.quantity}</td>
                  <td class="py-3.5 px-4 text-right font-mono text-slate-600">
                    R$ {item.unitPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                  <td class="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                    R$ {item.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Totals & PIX Box */}
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* PIX QR Code Box */}
          <div class="md:col-span-7 bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200/80 space-y-4">
            <div class="flex items-center space-x-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
              <QrCode class="w-4 h-4 text-emerald-700" />
              <span>Pagamento Instantâneo via PIX</span>
            </div>

            <div class="flex flex-col sm:flex-row items-center gap-4">
              <div class="w-28 h-28 bg-white p-2 rounded-xl border border-emerald-300 shadow-2xs shrink-0 flex items-center justify-center">
                <img src={qrCodeUrl} alt="QR Code PIX" class="w-full h-full object-contain" />
              </div>

              <div class="space-y-2 text-xs w-full">
                <p class="text-emerald-950 font-medium text-[11px] leading-tight">
                  Escaneie o QR Code acima no app do seu banco ou copie a chave Pix Copia e Cola.
                </p>

                <div class="relative">
                  <input
                    type="text"
                    readOnly
                    value={pixPayload}
                    class="w-full pr-8 pl-2.5 py-1.5 text-[10px] font-mono bg-white border border-emerald-200 rounded-lg text-slate-700 truncate"
                  />
                  <button
                    onClick={handleCopyPix}
                    class="absolute right-2 top-1/2 -translate-y-1/2 text-emerald-700 hover:text-emerald-900 p-0.5"
                    title="Copiar PIX"
                  >
                    {copied ? <Check class="w-3.5 h-3.5 text-emerald-600" /> : <Copy class="w-3.5 h-3.5" />}
                  </button>
                </div>

                {copied && (
                  <span class="text-[10px] text-emerald-700 font-bold block">
                    ✓ Código PIX copiado com sucesso!
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Totals Summary */}
          <div class="md:col-span-5 space-y-2 text-xs">
            <div class="flex justify-between py-1 text-slate-600">
              <span>Subtotal:</span>
              <span class="font-mono font-semibold">
                R$ {invoice.subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>

            {invoice.discount > 0 && (
              <div class="flex justify-between py-1 text-red-600">
                <span>Desconto Aplicado:</span>
                <span class="font-mono font-semibold">
                  - R$ {invoice.discount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            )}

            {invoice.lateInterestAmount > 0 && (
              <div class="flex justify-between py-1 text-amber-700">
                <span>Juros por Atraso ({invoice.lateInterestRate}%):</span>
                <span class="font-mono font-semibold">
                  + R$ {invoice.lateInterestAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            )}

            <div class="flex justify-between py-3 border-t-2 border-slate-900 text-base font-extrabold text-slate-900">
              <span>Total da Fatura:</span>
              <span class="font-mono text-emerald-700">
                R$ {invoice.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

        </div>

        {/* Footer Notes */}
        <div class="pt-6 border-t border-slate-200 text-center text-[11px] text-slate-500">
          <p>{invoice.notes || 'Agradecemos pela parceria. Freesworder Admin Portal.'}</p>
        </div>

      </div>

      {/* Edit Invoice Modal */}
      {isEditModalOpen && (
        <InvoiceModal
          invoice={invoice}
          onClose={() => setIsEditModalOpen(false)}
          onSave={(data) => {
            updateInvoice(invoice.id, data);
            setIsEditModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
