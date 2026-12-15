import { Sale } from '@/types';

interface ReportOptions {
  sales: Sale[];
  filterDescription: string[];
  title?: string;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const formatDate = (d: Date | string) =>
  new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

const formatMoney = (n: number) =>
  n.toLocaleString('ru-RU', { maximumFractionDigits: 2 }) + ' ₽';

const TYPE_LABELS: Record<string, string> = {
  'майский': 'Майский (весенний)',
  'летний': 'Летний',
  'поздний': 'Поздний (осенний)',
};

export function printSaleReport({
  sales,
  filterDescription,
  title = 'Отчёт по продажам мёда',
}: ReportOptions) {
  if (sales.length === 0) {
    alert('Нет данных для отчёта. Измените фильтры.');
    return;
  }

  const rows = sales.map(s => {
    const total = s.amountKg * s.pricePerKg;
    const typeLabel = TYPE_LABELS[s.honeyType] || s.honeyType;
    return `
      <tr>
        <td class="nowrap">${formatDate(s.date)}</td>
        <td class="nowrap">${escapeHtml(typeLabel)}</td>
        <td class="right nowrap">${s.amountKg.toFixed(1)}</td>
        <td class="right nowrap">${formatMoney(s.pricePerKg)}</td>
        <td class="right nowrap"><strong>${formatMoney(total)}</strong></td>
        <td>${s.buyer ? escapeHtml(s.buyer) : '—'}</td>
        <td>${s.notes ? escapeHtml(s.notes) : '—'}</td>
      </tr>
    `;
  }).join('');

  const totalKg = sales.reduce((sum, s) => sum + s.amountKg, 0);
  const totalMoney = sales.reduce((sum, s) => sum + s.amountKg * s.pricePerKg, 0);

  const byType = new Map<string, { kg: number; money: number }>();
  sales.forEach(s => {
    const prev = byType.get(s.honeyType) || { kg: 0, money: 0 };
    byType.set(s.honeyType, {
      kg: prev.kg + s.amountKg,
      money: prev.money + s.amountKg * s.pricePerKg,
    });
  });
  const byTypeHtml = Array.from(byType.entries())
    .sort((a, b) => b[1].money - a[1].money)
    .map(([type, v]) => {
      const label = TYPE_LABELS[type] || type;
      return `<span class="type-chip">${escapeHtml(label)}: <strong>${v.kg.toFixed(1)} кг</strong> · <strong>${formatMoney(v.money)}</strong></span>`;
    })
    .join(' · ');

  const filtersHtml = filterDescription.length > 0
    ? `<div class="filters"><strong>Примененные фильтры:</strong> ${filterDescription.map(escapeHtml).join(' · ')}</div>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; padding: 20px; color: #171717; font-size: 12px; margin: 0; }
    h1 { font-size: 18px; margin: 0 0 6px 0; }
    .meta { color: #666; font-size: 11px; margin-bottom: 14px; }
    .filters { background: #f5f5f5; padding: 8px 12px; border-radius: 6px; margin-bottom: 14px; font-size: 11px; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #c7c7c7; padding: 5px 7px; text-align: left; vertical-align: top; }
    th { background: #f0f0f0; font-weight: 600; font-size: 11px; }
    td { font-size: 11px; }
    .right { text-align: right; }
    .nowrap { white-space: nowrap; }
    .summary { margin-top: 14px; padding-top: 8px; border-top: 1px solid #ddd; font-size: 11px; color: #444; }
    .total { font-size: 14px; font-weight: 700; color: #171717; margin-bottom: 6px; }
    .type-chip { display: inline-block; margin-right: 4px; font-size: 11px; color: #555; }
    @media print { body { padding: 0; } }
    @page { margin: 12mm; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="meta">
    Сформирован: ${new Date().toLocaleString('ru-RU')} · Записей: ${sales.length}
  </div>
  ${filtersHtml}
  <table>
    <thead>
      <tr>
        <th>Дата</th>
        <th>Тип мёда</th>
        <th class="right">Кол-во, кг</th>
        <th class="right">Цена за кг</th>
        <th class="right">Сумма</th>
        <th>Покупатель</th>
        <th>Примечания</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
  <div class="summary">
    <div class="total">Итого: ${totalKg.toFixed(1)} кг · ${formatMoney(totalMoney)}</div>
    ${byTypeHtml ? `<div>По типам: ${byTypeHtml}</div>` : ''}
  </div>
  <script>
    window.onload = function() { setTimeout(function() { window.print(); }, 250); };
  </script>
</body>
</html>`;

  const printWindow = window.open('', '_blank', 'width=1100,height=750');
  if (!printWindow) {
    alert('Разрешите всплывающие окна, чтобы открыть отчёт.');
    return;
  }
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}