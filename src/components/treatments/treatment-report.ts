import { Treatment, Colony, Hive, Apiary } from '@/types';

interface ReportOptions {
  treatments: Treatment[];
  colonies: Colony[];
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

export function printTreatmentReport({
  treatments,
  colonies,
  hives,
  apiaries,
  filterDescription,
  title = 'Отчёт по обработкам пасеки',
}: ReportOptions) {
  if (treatments.length === 0) {
    alert('Нет данных для отчёта. Измените фильтры.');
    return;
  }

  const colonyMap = new Map(colonies.map(c => [c.id, c]));
  const hiveMap = new Map(hives.map(h => [h.id, h]));
  const apiaryMap = new Map(apiaries.map(a => [a.id, a]));

  const getHiveInfo = (colonyId: number) => {
    const colony = colonyMap.get(colonyId);
    if (!colony) return { hiveNumber: '—', apiaryName: '—' };
    const hive = hiveMap.get(colony.hiveId);
    if (!hive) return { hiveNumber: '—', apiaryName: '—' };
    const apiary = apiaryMap.get(hive.apiaryId);
    return {
      hiveNumber: hive.number,
      apiaryName: apiary?.name || '—',
    };
  };

  const rows = treatments.map(t => {
    const { hiveNumber, apiaryName } = getHiveInfo(t.colonyId);
    const statusText = t.effective ? 'Выполнена' : 'Ожидается';
    const statusClass = t.effective ? 'status-done' : 'status-pending';

    return `
      <tr>
        <td class="nowrap">${formatDate(t.date)}</td>
        <td class="nowrap"><strong>${escapeHtml(hiveNumber)}</strong></td>
        <td class="nowrap">${escapeHtml(apiaryName)}</td>
        <td class="nowrap">${escapeHtml(t.type)}</td>
        <td>${escapeHtml(t.product)}</td>
        <td class="nowrap">${t.dosage ? escapeHtml(t.dosage) : '—'}</td>
        <td class="nowrap center"><span class="${statusClass}">${statusText}</span></td>
        <td>${t.notes ? escapeHtml(t.notes) : '—'}</td>
      </tr>
    `;
  }).join('');

  const filtersHtml = filterDescription.length > 0
    ? `<div class="filters"><strong>Примененные фильтры:</strong> ${filterDescription.map(escapeHtml).join(' · ')}</div>`
    : '';

  const doneCount = treatments.filter(t => t.effective).length;
  const pendingCount = treatments.length - doneCount;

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
    .center { text-align: center; }
    .nowrap { white-space: nowrap; }
    .status-done { color: #15803d; font-weight: 600; }
    .status-pending { color: #b45309; font-weight: 600; }
    .summary {
      margin-top: 14px;
      font-size: 11px;
      color: #666;
      border-top: 1px solid #ddd;
      padding-top: 8px;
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
    Сформирован: ${new Date().toLocaleString('ru-RU')} · Записей: ${treatments.length}
  </div>
  ${filtersHtml}
  <table>
    <thead>
      <tr>
        <th>Дата</th>
        <th>Улей</th>
        <th>Пасека</th>
        <th>Тип</th>
        <th>Препарат</th>
        <th>Дозировка</th>
        <th class="center">Статус</th>
        <th>Примечания</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
  <div class="summary">
    Всего обработок в отчёте: ${treatments.length} · Выполнено: ${doneCount} · Ожидается: ${pendingCount}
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