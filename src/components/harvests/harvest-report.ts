import { Harvest, Hive, Apiary } from '@/types';

interface ReportOptions {
  harvests: Harvest[];
  hives: Hive[];
  apiaries: Apiary[];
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

const TYPE_LABELS: Record<string, string> = {
  'майский': 'Майский (весенний)',
  'летний': 'Летний',
  'поздний': 'Поздний (осенний)',
};

export function printHarvestReport({
  harvests,
  hives,
  apiaries,
  filterDescription,
  title = 'Отчёт по медосбору пасеки',
}: ReportOptions) {
  if (harvests.length === 0) {
    alert('Нет данных для отчёта. Измените фильтры.');
    return;
  }

  const hiveMap = new Map(hives.map(h => [h.id, h]));
  const apiaryMap = new Map(apiaries.map(a => [a.id, a]));

  const getHiveInfo = (hiveId: number) => {
    const hive = hiveMap.get(hiveId);
    if (!hive) return { number: '—', apiaryName: '—' };
    const apiary = apiaryMap.get(hive.apiaryId);
    return {
      number: hive.number,
      apiaryName: apiary?.name || '—',
    };
  };

  const rows = harvests.map(h => {
    const { number, apiaryName } = getHiveInfo(h.hiveId);
    const typeLabel = TYPE_LABELS[h.type] || h.type;

    return `
      <tr>
        <td class="nowrap">${formatDate(h.date)}</td>
        <td class="nowrap"><strong>${escapeHtml(number)}</strong></td>
        <td class="nowrap">${escapeHtml(apiaryName)}</td>
        <td class="nowrap">${escapeHtml(typeLabel)}</td>
        <td class="nowrap right"><strong>${h.amount.toFixed(1)}</strong></td>
        <td>${h.quality ? escapeHtml(h.quality) : '—'}</td>
        <td>${h.notes ? escapeHtml(h.notes) : '—'}</td>
      </tr>
    `;
  }).join('');

  const totalAmount = harvests.reduce((sum, h) => sum + h.amount, 0);

  // Сводка по типам мёда
  const byType = new Map<string, number>();
  harvests.forEach(h => {
    byType.set(h.type, (byType.get(h.type) || 0) + h.amount);
  });
  const byTypeHtml = Array.from(byType.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([type, amount]) => {
      const label = TYPE_LABELS[type] || type;
      return `<span class="type-chip">${escapeHtml(label)}: <strong>${amount.toFixed(1)} кг</strong></span>`;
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
    body {
      font-family: Arial, Helvetica, sans-serif;
      padding: 20px;
      color: #171717;
      font-size: 12px;
      margin: 0;
    }
    h1 { font-size: 18px; margin: 0 0 6px 0; }
    .meta { color: #666; font-size: 11px; margin-bottom: 14px; }
    .filters {
      background: #f5f5f5;
      padding: 8px 12px;
      border-radius: 6px;
      margin-bottom: 14px;
      font-size: 11px;
    }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
    th, td {
      border: 1px solid #c7c7c7;
      padding: 5px 7px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #f0f0f0;
      font-weight: 600;
      font-size: 11px;
    }
    td { font-size: 11px; }
    .right { text-align: right; }
    .nowrap { white-space: nowrap; }
    .summary {
      margin-top: 14px;
      padding-top: 8px;
      border-top: 1px solid #ddd;
      font-size: 11px;
      color: #444;
    }
    .total {
      font-size: 13px;
      font-weight: 700;
      color: #171717;
      margin-bottom: 6px;
    }
    .type-chip {
      display: inline-block;
      margin-right: 4px;
      font-size: 11px;
      color: #555;
    }
    @media print {
      body { padding: 0; }
    }
    @page { margin: 12mm; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="meta">
    Сформирован: ${new Date().toLocaleString('ru-RU')} · Записей: ${harvests.length}
  </div>
  ${filtersHtml}
  <table>
    <thead>
      <tr>
        <th>Дата</th>
        <th>Улей</th>
        <th>Пасека</th>
        <th>Тип мёда</th>
        <th class="right">Кол-во, кг</th>
        <th>Качество</th>
        <th>Примечания</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
  <div class="summary">
    <div class="total">Итого мёда: ${totalAmount.toFixed(1)} кг</div>
    ${byTypeHtml ? `<div>По типам: ${byTypeHtml}</div>` : ''}
  </div>
  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 250);
    };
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