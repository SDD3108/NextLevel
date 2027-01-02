import React from "react";
import { useState } from "react";

const Platforms = ({ items, request, onChange })=>{
  const [draft, setDraft] = useState({ name: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function change(method, id) {
    setError("");
    setBusy(true);
    try {
      const body = ["POST", "PUT"].includes(method) ? { name: draft.name.trim() } : undefined;
      const data = await request("/platforms" + (id == null ? "" : "/" + id), method, body);
      if (method === "GET") {
        setDraft(data);
      } else {
        setDraft({ name: "" });
        onChange(method === "DELETE" ? id : null);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <details className="my-3 border rounded-3 p-3">
      <summary className="fw-semibold">Manage platforms ({items.length})</summary>
      <form onSubmit={(e) => {
        e.preventDefault();
        change(draft.id == null ? "POST" : "PUT", draft.id);
      }}>
        <fieldset disabled={busy} className="d-flex flex-wrap gap-2 my-3">
          <input required maxLength={60} className="form-control w-auto flex-fill"
            aria-label="Platform name" placeholder="Platform name" value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          <button className="btn btn-dark" disabled={!draft.name.trim()}>
            {draft.id == null ? "Add platform" : "Save platform"}
          </button>
          {draft.id != null && <button type="button" className="btn btn-light"
            onClick={() => { setDraft({ name: "" }); setError(""); }}>Cancel</button>}
        </fieldset>
      </form>
      {error && <p role="alert" className="text-danger">{error}</p>}
      {items.map((item) => (
        <div key={item.id} className="d-flex gap-2 align-items-center py-1">
          <span className="me-auto text-break">{item.name}</span>
          <button disabled={busy} className="btn btn-sm btn-outline-dark"
            onClick={() => change("GET", item.id)}>Rename</button>
          <button disabled={busy} className="btn btn-sm btn-outline-danger"
            onClick={() => {
              if (window.confirm("Delete platform " + item.name + "?")) change("DELETE", item.id);
            }}>Delete</button>
        </div>
      ))}
    </details>
  );
}

// TODO (Сара) • Сравни названия и цены с ответом /api/prices.
// Проверь отдельно отсутствие совпадений, ответ 502 и повторный запрос.
export const Prices = ({ title, request })=>{
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const lookup = async()=>{
    setBusy(true);
    try{
      const rows = await request("/prices?title=" + encodeURIComponent(title));
      setResult(rows.length ? rows.map((row) =>
        row.title + " · $" + Number(row.priceUsd).toFixed(2)
      ).join(" / ") : "No PC prices found.")
    }
    catch(error){
      setResult(error.message);
    }
    finally{
      setBusy(false);
    }
  }

  return (
    <div className="w-100 d-flex align-items-center gap-2 flex-wrap">
      <button disabled={busy} onClick={lookup} className="btn btn-sm btn-link text-dark p-0">
        {busy ? "Checking…" : "PC prices on CheapShark"}
      </button>
      <small role="status" className="text-break">{result}</small>
    </div>
  );
}

export default Platforms