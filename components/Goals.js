import { useState } from "react";

const defaultGoal = {
  title: "",
  target: "",
  deadline: "",
  relatedCategory: "Salário",
};

const categories = [
  "Salário",
  "Moradia",
  "Alimentação",
  "Transporte",
  "Lazer",
  "Outros",
];

export default function Goals({ goals, transactions, onChange }) {
  const [form, setForm] = useState(defaultGoal);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newGoal = {
      id: String(Date.now()),
      title: form.title,
      target: Number(form.target),
      deadline: form.deadline,
      relatedCategory: form.relatedCategory,
    };

    onChange([newGoal, ...goals]);
    setForm(defaultGoal);
  }

  function handleDelete(id) {
    onChange(goals.filter((goal) => goal.id !== id));
  }

  return (
    <section className="section-card">
      <div className="card form-card">
        <h2>Nova Meta</h2>
        <form className="goal-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Objetivo"
            value={form.title}
            onChange={(event) => handleChange("title", event.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Valor alvo"
            value={form.target}
            onChange={(event) => handleChange("target", event.target.value)}
            required
          />
          <input
            type="date"
            value={form.deadline}
            onChange={(event) => handleChange("deadline", event.target.value)}
            required
          />
          <select
            value={form.relatedCategory}
            onChange={(event) =>
              handleChange("relatedCategory", event.target.value)
            }
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <button type="submit" className="primary-button">
            Adicionar meta
          </button>
        </form>
      </div>

      <div className="card table-card">
        <h2>Metas financeiras</h2>
        <div className="goals-grid">
          {goals.map((goal) => {
            const related = transactions.filter(
              (item) => item.category === goal.relatedCategory,
            );
            const progress = Math.min(
              100,
              Math.round((related.length * 100) / (goal.target || 1)),
            );

            return (
              <div key={goal.id} className="goal-card">
                <div className="goal-header">
                  <h3>{goal.title}</h3>
                  <span>{goal.deadline}</span>
                </div>
                <p>Meta: R$ {goal.target.toFixed(2)}</p>
                <p>Categoria de referência: {goal.relatedCategory}</p>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p>{progress}% concluído</p>
                <button
                  type="button"
                  className="danger small"
                  onClick={() => handleDelete(goal.id)}
                >
                  Excluir meta
                </button>
              </div>
            );
          })}
          {goals.length === 0 && (
            <p>Cadastre uma meta para acompanhar seu progresso.</p>
          )}
        </div>
      </div>
    </section>
  );
}
