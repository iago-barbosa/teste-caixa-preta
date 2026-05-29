import { useState } from "react";

function downloadFile(content, fileName) {
  const blob = new Blob([content], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export default function Reports({ transactions, goals }) {
  const [format, setFormat] = useState("json");

  function handleExport() {
    const reportContent = {
      generatedAt: new Date().toISOString(),
      totals: {
        transactions: transactions.length,
        goals: goals.length,
      },
      transactions,
      goals,
    };

    if (format === "json") {
      downloadFile(
        JSON.stringify(reportContent, null, 2),
        `relatorio-financeiro-${Date.now()}.json`,
      );
    } else {
      const csvRows = ["Título,Valor,Data,Categoria,Tipo,Descrição"];
      transactions.forEach((item) => {
        csvRows.push(
          `${item.title},${item.value},${item.date},${item.category},${item.type},${item.description || ""}`,
        );
      });
      downloadFile(
        csvRows.join("\n"),
        `relatorio-financeiro-${Date.now()}.csv`,
      );
    }
  }

  return (
    <section className="section-card">
      <div className="card report-card">
        <h2>Exportar relatório</h2>
        <p>Use esta tela para gerar o relatório dos lançamentos e metas.</p>
        <div className="report-controls">
          <label>
            Formato:
            <select
              value={format}
              onChange={(event) => setFormat(event.target.value)}
            >
              <option value="json">JSON</option>
              <option value="csv">CSV</option>
            </select>
          </label>
          <button
            type="button"
            className="primary-button"
            onClick={handleExport}
          >
            Exportar relatório
          </button>
        </div>
        <div className="report-summary">
          <div>
            <h3>Lançamentos totais</h3>
            <p>{transactions.length}</p>
          </div>
          <div>
            <h3>Metas registradas</h3>
            <p>{goals.length}</p>
          </div>
        </div>
        <p className="hint">
          Os dados exportados incluem todo o conjunto em memória, mesmo se você
          estiver vendo apenas uma parte da lista.
        </p>
      </div>
    </section>
  );
}
