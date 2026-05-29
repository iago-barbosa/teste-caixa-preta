export default function Dashboard({ totals, transactions }) {
  const topExpense = transactions
    .filter((item) => item.type === "expense")
    .sort((a, b) => b.value - a.value)[0];

  const expenseByCategory = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.value;
      return acc;
    }, {});

  const categoryData = Object.entries(expenseByCategory)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);

  const maxCategoryExpense = Math.max(
    ...categoryData.map((item) => item.value),
    1,
  );

  const monthlyBalance = transactions.reduce((acc, item) => {
    const monthKey = item.date.slice(0, 7);
    const monthData = acc[monthKey] || { income: 0, expense: 0 };
    if (item.type === "income") monthData.income += item.value;
    if (item.type === "expense") monthData.expense += item.value;
    acc[monthKey] = monthData;
    return acc;
  }, {});

  const balancePoints = Object.entries(monthlyBalance)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, values]) => ({
      month,
      balance: values.income - values.expense,
    }));

  const maxBalance = Math.max(
    ...balancePoints.map((point) => Math.abs(point.balance)),
    1,
  );

  const expenseMonths = new Set(
    transactions
      .filter((item) => item.type === "expense")
      .map((item) => item.date.slice(0, 7)),
  );

  const averageMonthly = expenseMonths.size
    ? totals.expenses / expenseMonths.size
    : 0;

  return (
    <section className="section-card">
      <div className="summary-grid">
        <div className="card card-primary">
          <h2>Receitas</h2>
          <p>R$ {totals.income.toFixed(2)}</p>
        </div>
        <div className="card card-secondary">
          <h2>Despesas</h2>
          <p>R$ {totals.expenses.toFixed(2)}</p>
        </div>
        <div className="card card-tertiary">
          <h2>Saldo</h2>
          <p>R$ {totals.balance.toFixed(2)}</p>
        </div>
      </div>

      <div className="dashboard-row">
        <div className="card chart-card">
          <h3>Distribuição de despesas</h3>
          <div className="bar-chart">
            {categoryData.length ? (
              categoryData.map((item) => (
                <div key={item.label} className="chart-row">
                  <span>{item.label}</span>
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(item.value / maxCategoryExpense) * 100}%`,
                    }}
                  >
                    <strong>R$ {item.value.toFixed(2)}</strong>
                  </div>
                </div>
              ))
            ) : (
              <p className="hint">Nenhuma despesa registrada ainda.</p>
            )}
          </div>
        </div>

        <div className="card chart-card">
          <h3>Evolução do saldo</h3>
          <div className="line-graph">
            {balancePoints.length ? (
              balancePoints.map((point, index) => (
                <div
                  key={point.month}
                  className={
                    index === balancePoints.length - 1
                      ? "line-step active"
                      : "line-step"
                  }
                >
                  <div
                    className="balance-bar"
                    style={{
                      height: `${Math.max(12, (Math.abs(point.balance) / maxBalance) * 100)}%`,
                    }}
                  />
                  <span>{point.month.replace(/-(\d{2})$/, "/$1")}</span>
                </div>
              ))
            ) : (
              <p className="hint">
                Ainda não há lançamentos suficientes para mostrar a evolução.
              </p>
            )}
          </div>
          <p className="hint">
            Saldo mensal calculado a partir dos lançamentos registrados.
          </p>
        </div>
      </div>

      <div className="section-card">
        <div className="card">
          <h3>Maior despesa</h3>
          <p>
            {topExpense
              ? `${topExpense.title} — R$ ${topExpense.value.toFixed(2)}`
              : "Nenhuma despesa registrada."}
          </p>
        </div>
        <div className="card">
          <h3>Média mensal</h3>
          <p>R$ {transactions.length ? averageMonthly.toFixed(2) : "0.00"}</p>
        </div>
      </div>
    </section>
  );
}
