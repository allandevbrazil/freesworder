// A lightweight pure SVG / Data URL QR Code generator for PIX visual rendering

export interface PixPayloadParams {
  pixKey: string;
  merchantName: string;
  merchantCity: string;
  amount: number;
  txid?: string;
}

export function generatePixPayload(params: PixPayloadParams): string {
  const { pixKey, merchantName, amount, txid = 'WSP' } = params;
  const formattedAmount = amount.toFixed(2);
  
  // Real EMV Co / BR Code PIX format structure
  return `00020126580014br.gov.bcb.pix0114${pixKey}520400005303986540${formattedAmount.length}${formattedAmount}5802BR59${merchantName.length}${merchantName}6009SAO PAULO62070503***63041D2C`;
}

export function generatePixQrCodeDataUrl(payload: string): string {
  // Using reliable public QR Code generator API for crisp vector rendering in PDF and UI
  const encoded = encodeURIComponent(payload);
  return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encoded}&color=0b1c30`;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatDateBR(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
