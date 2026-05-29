"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Dashboard from "../components/Dashboard";
import Goals from "../components/Goals";
import Reports from "../components/Reports";
import Transactions from "../components/Transactions";
import { loadData, saveData } from "../lib/storage";

const tabs = [
  { id: "dashboard", label: "Dashboard" },
  { id: "transactions", label: "Lançamentos" },
  { id: "goals", label: "Metas" },
  { id: "reports", label: "Relatórios" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [data, setData] = useState({ transactions: [], goals: [] });
  const [flash, setFlash] = useState("");

  useEffect(() => {
    const stored = loadData();
    setData(stored);
  }, []);

  useEffect(() => {
    if (data.transactions.length || data.goals.length) {
      saveData(data);
    }
  }, [data]);

  const totals = useMemo(() => {
    const income = data.transactions
      .filter((item) => item.type === "income")
      .reduce((sum, record) => sum + record.value, 0);
    const expenses = data.transactions
      .filter((item) => item.type === "expense")
      .reduce((sum, record) => sum + record.value, 0);
    return {
      income,
      expenses,
      balance: income - expenses,
    };
  }, [data.transactions]);

  function handleSave(updated) {
    setData(updated);
    setFlash("Dados atualizados com sucesso.");
    window.setTimeout(() => setFlash(""), 2200);
  }

  return (
    <div className="app-shell">
      <Sidebar tabs={tabs} active={activeTab} onSelect={setActiveTab} />
      <main className="main-content">
        <header className="page-header">
          <div>
            <h1>Controle Financeiro</h1>
            <p>Interface frontend com dados locais e relatório exportável.</p>
          </div>
          <span className={flash ? "toast visible" : "toast"}>{flash}</span>
        </header>

        {activeTab === "dashboard" && (
          <Dashboard totals={totals} transactions={data.transactions} />
        )}
        {activeTab === "transactions" && (
          <Transactions
            transactions={data.transactions}
            onChange={(transactions) => handleSave({ ...data, transactions })}
          />
        )}
        {activeTab === "goals" && (
          <Goals
            goals={data.goals}
            transactions={data.transactions}
            onChange={(goals) => handleSave({ ...data, goals })}
          />
        )}
        {activeTab === "reports" && (
          <Reports transactions={data.transactions} goals={data.goals} />
        )}
      </main>
    </div>
  );
}
