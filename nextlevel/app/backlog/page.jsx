"use client";

import { useEffect, useState } from "react";
import Header from "@/src/common/header/header";
import Footer from "@/src/common/footer/footer";

const api = "http://localhost:3000/api/backlog";
const initial = { title: "", status: "Plan to play" };

const request = async (path, method = "GET", body, signal) => {
  const response = await fetch(api + path, {
    method,
    signal,
    cache: "no-store",
    headers: body ? { "Content-Type": "application/json" } : {},
    body: JSON.stringify(body),
  });
  if (response.status == 204) {
    return;
  }
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
};

export default function Backlog() {
  const [games, setGames] = useState(null);
  const [game, setGame] = useState(initial);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [revision, refresh] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    request(
      "?search=" + encodeURIComponent(search.trim()),
      "GET",
      undefined,
      controller.signal
    )
      .then((data) => {
        if (!controller.signal.aborted) {
          setGames(data);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      });
    return () => controller.abort();
  }, [search, revision]);

  async function action(method, id) {
    setBusy(true);
    setError("");
    try {
      const body = method == "POST" || method == "PUT" ? { title: game.title.trim(), status: game.status } : undefined;
      const result = await request(id == null ? "" : "/" + id, method, body);
      if (method == "GET") {
        return setGame(result);
      }
      if (method != "DELETE" || id == game.id) {
        setGame(initial);
      }
      if (method != "DELETE") {
        setSearch("");
      }
      refresh((value) => value + 1);
    }
    catch (err){
      setError(err.message);
    }
    finally{
      setBusy(false);
    }
  }

  return (
    <>
      <Header />
      <main className="container py-5" style={{ minHeight: "70vh" }}>
        <h1 className="display-4 fw-bold mb-4">My backlog</h1>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            action(game.id == null ? "POST" : "PUT", game.id);
          }}
        >
          <fieldset
            disabled={busy}
            className="d-flex gap-2 flex-wrap bg-white rounded-4 p-3 border"
          >
            <input
              className="form-control flex-fill w-auto"
              aria-label="Game title"
              placeholder="Game title"
              required
              maxLength={100}
              value={game.title}
              onChange={(event) =>
                setGame({ ...game, title: event.target.value })
              }
            />
            <select
              className="form-select w-auto"
              aria-label="Progress"
              value={game.status}
              onChange={(event) =>
                setGame({ ...game, status: event.target.value })
              }
            >
              <option>Plan to play</option>
              <option>Playing</option>
              <option>Finished</option>
            </select>
            <button className="btn btn-dark">
              {game.id == null ? "Add game" : "Save changes"}
            </button>
            {game.id != null && (
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setGame(initial)}
              >
                Cancel
              </button>
            )}
          </fieldset>
        </form>
        <input
          className="form-control my-4"
          type="search"
          aria-label="Search backlog"
          placeholder="Search backlog"
          value={search}
          onChange={(event) => {
            setError("");
            setSearch(event.target.value);
          }}
        />
        {error && (
          <p role="alert" className="text-danger">
            {error}
          </p>
        )}
        {!error && !games && <p>Loading…</p>}
        {!error && games?.length === 0 && (
          <p>{search ? "No matching games." : "Add your first game above."}</p>
        )}
        {games?.map((item) => (
          <div
            key={item.id}
            className="d-flex flex-wrap align-items-center gap-2 border-bottom py-3"
          >
            <strong className="me-auto text-break">{item.title}</strong>
            <span className="rounded-pill text-bg-light text-2xl">
              {item.status}
            </span>
            <button
              className="btn btn-outline-dark"
              disabled={busy}
              onClick={() => action("GET", item.id)}
            >
              Edit
            </button>
            <button
              className="btn btn-outline-danger"
              disabled={busy}
              onClick={() => {
                if (window.confirm("Delete " + item.title + "?"))
                  action("DELETE", item.id);
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </main>
      <Footer />
    </>
  );
}
