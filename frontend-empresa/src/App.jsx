import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/api/employees";

const INITIAL_FORM = {
  nss: "",
  nombreEmpleado: "",
  fechaNac: "",
  dir: "",
  sexo: "m",
};

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Error al consultar la API (${response.status})`);
      }
      const data = await response.json();
      setEmployees(data);
    } catch (err) {
      setError(err.message || "No se pudo conectar con el servidor");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setSubmitting(true);
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || data?.error || `Error al registrar (${response.status})`);
      }

      setForm(INITIAL_FORM);
      setSuccess("Empleado registrado correctamente.");
      await loadEmployees();
    } catch (err) {
      setError(err.message || "No se pudo registrar el empleado");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main style={{ maxWidth: "900px", margin: "2rem auto", fontFamily: "sans-serif", padding: "0 1rem" }}>
      <h1>Empleados — Empresa</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "0.75rem",
          marginBottom: "1.5rem",
          padding: "1rem",
          border: "1px solid #444",
          borderRadius: "8px",
        }}
      >
        <input
          type="text"
          name="nss"
          placeholder="NSS"
          value={form.nss}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="nombreEmpleado"
          placeholder="Nombre completo"
          value={form.nombreEmpleado}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="fechaNac"
          value={form.fechaNac}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="dir"
          placeholder="Dirección"
          value={form.dir}
          onChange={handleChange}
          required
        />
        <select name="sexo" value={form.sexo} onChange={handleChange}>
          <option value="m">Masculino (m)</option>
          <option value="f">Femenino (f)</option>
        </select>
        <button type="submit" disabled={submitting} style={{ cursor: "pointer", padding: "0.5rem 1rem" }}>
          {submitting ? "Guardando..." : "Registrar"}
        </button>
      </form>

      {success && <p style={{ color: "lightgreen" }}>{success}</p>}
      {loading && <p>Cargando empleados...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {!loading && !error && (
        <table border="1" cellPadding="8" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>NSS</th>
              <th>Nombre</th>
              <th>Fecha Nac.</th>
              <th>Dirección</th>
              <th>Sexo</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No hay empleados registrados.
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp.nss}>
                  <td>{emp.nss}</td>
                  <td>{emp.nombreEmpleado}</td>
                  <td>{emp.fechaNac ? String(emp.fechaNac).slice(0, 10) : ""}</td>
                  <td>{emp.dir}</td>
                  <td>{emp.sexo}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </main>
  );
}