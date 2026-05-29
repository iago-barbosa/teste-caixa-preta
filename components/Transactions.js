import { useMemo, useState } from "react";

const defaultForm = {
  title: "",
  value: "",
  date: "",
  category: "Salário",
  type: "expense",
  description: "",
};

const categories = [
  "Salário",
  "Moradia",
  "Alimentação",
  "Transporte",
  "Lazer",
  "Outros",
];

export default function Transactions({ transactions, onChange }) {
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedType, setSelectedType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      if (selectedType !== "all" && item.type !== selectedType) {
        return false;
      }
      if (dateRange.start && new Date(item.date) < new Date(dateRange.start)) {
        return false;
      }
      if (dateRange.end && new Date(item.date) > new Date(dateRange.end)) {
        return false;
      }
      return true;
    });
  }, [transactions, selectedType, dateRange]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const payload = {
      id: editingId ? editingId : String(Date.now()),
      title: form.title,
      value: Number(form.value),
      date: form.date,
      category: form.category,
      type: form.type,
      description: form.description,
    };

    if (editingId) {
      onChange(
        transactions.map((item) => (item.id === editingId ? payload : item)),
      );
    } else {
      onChange([payload, ...transactions]);
    }

    setForm(defaultForm);
    setEditingId(null);
  }

  function handleEdit(entry) {
    setEditingId(entry.id);
    setForm({
      title: entry.title,
      value: String(entry.value),
      date: entry.date,
      category: entry.category,
      type: entry.type,
      description: entry.description || "",
    });
  }

  function handleDelete(id) {
    onChange(transactions.filter((item) => item.id !== id));
  }

  return (
    <section className="section-card">
      <div className="form-card card">
        <h2>{editingId ? "Editar lançamento" : "Novo lançamento"}</h2>
        <form onSubmit={handleSubmit} className="transaction-form">
          <input
            type="text"
            placeholder="Título"
            value={form.title}
            onChange={(event) => handleChange("title", event.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Valor"
            value={form.value}
            onChange={(event) => handleChange("value", event.target.value)}
            required
          />
          <input
            type="date"
            value={form.date}
            onChange={(event) => handleChange("date", event.target.value)}
            required
          />
          <select
            value={form.category}
            onChange={(event) => handleChange("category", event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <select
            value={form.type}
            onChange={(event) => handleChange("type", event.target.value)}
          >
            <option value="income">Receita</option>
            <option value="expense">Despesa</option>
          </select>
          <textarea
            placeholder="Descrição (opcional)"
            value={form.description}
            onChange={(event) =>
              handleChange("description", event.target.value)
            }
          />
          <button type="submit" className="primary-button">
            {editingId ? "Salvar alterações" : "Adicionar lançamento"}
          </button>
        </form>
      </div>

      <div className="card filter-card">
        <h3>Filtros</h3>
        <div className="filter-row">
          <select
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
          >
            <option value="all">Todas</option>
            <option value="income">Receitas</option>
            <option value="expense">Despesas</option>
          </select>
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="all">Todas as categorias</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={dateRange.start}
            onChange={(event) =>
              setDateRange((prev) => ({ ...prev, start: event.target.value }))
            }
          />
          <input
            type="date"
            value={dateRange.end}
            onChange={(event) =>
              setDateRange((prev) => ({ ...prev, end: event.target.value }))
            }
          />
        </div>
        <p className="hint">
          Alguns filtros são aplicados corretamente, mas a categoria pode não
          influenciar a lista.
        </p>
      </div>

      <div className="card table-card">
        <h2>Lançamentos</h2>
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Categoria</th>
              <th>Valor</th>
              <th>Data</th>
              <th>Tipo</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.title}</td>
                <td>{entry.category}</td>
                <td
                  className={entry.type === "expense" ? "negative" : "positive"}
                >
                  R$ {entry.value.toFixed(2)}
                </td>
                <td>{entry.date}</td>
                <td>{entry.type === "income" ? "Receita" : "Despesa"}</td>
                <td>
                  <button type="button" onClick={() => handleEdit(entry)}>
                    Editar
                  </button>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => handleDelete(entry.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="6">Nenhum lançamento encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
