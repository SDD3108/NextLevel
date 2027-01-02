"use client";

import React from "react";
import { useEffect, useState } from "react";
import Header from "@/src/common/header/header";
import { Platforms, Prices } from "./Catalog";
import Footer from "@/src/common/footer/footer";

// Платформы доступны и со старым массивом игр. После миграции списка
// появятся поля связей, пагинация и цены.
// TODO (Сара) • Сверь поля жанра и цены с ответами своих маршрутов.
const api = "http://localhost:3000/api";
const limit = 5;
const initial = { title: "", status: "Plan to play" };

const request = async (path, method = "GET", body, signal)=>{
  const response = await fetch(api + path, {
    method,
    signal,
    cache: "no-store",
    headers: body ? { "Content-Type": "application/json" } : {},
    body: JSON.stringify(body),
  });
  if(response.status == 204){
    return;
  }
  const data = await response.json();
  if(!response.ok){
    throw new Error(data.message || "Request failed");
  }
  return data;
}
export default function Backlog(){
  const [games, setGames] = useState(null);
  const [game, setGame] = useState(initial);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [revision, refresh] = useState(0);
  const [busy, setBusy] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [extended, setExtended] = useState(false);
  const [platforms, setPlatforms] = useState([]);
  const [genres, setGenres] = useState([]);
  const [catalogRevision, reloadCatalog] = useState(0);
  const [catalogError, setCatalogError] = useState("");
  const [genreError, setGenreError] = useState("");
  const [listError, setListError] = useState("");
  const pages = Math.max(1, Math.ceil(total / limit));

  useEffect(() => {
    const controller = new AbortController();
    request("/platforms", "GET", undefined, controller.signal)
      .then((items)=>{
        if(controller.signal.aborted){
          return
        }
        setPlatforms(items);
        setCatalogError("");
      })
      .catch((err)=>{
        if(!controller.signal.aborted){
          setCatalogError(err.message)
        }
      });
    return () => controller.abort();
  }, [catalogRevision]);

  useEffect(() => {
    if (!extended) return;
    const controller = new AbortController();
    request("/genres", "GET", undefined, controller.signal)
      .then((items) => {
        if (controller.signal.aborted) return;
        setGenres(items);
        setGenreError("");
      })
      .catch((err) => {
        if (!controller.signal.aborted) setGenreError(err.message);
      });
    return () => controller.abort();
  }, [extended, catalogRevision]);

  useEffect(() => {
    const controller = new AbortController();
    request(
      "/backlog?" + new URLSearchParams({ search: search.trim(), page, limit }),
      "GET",
      undefined,
      controller.signal
    )
      .then((data) => {
        if (!controller.signal.aborted) {
          const legacy = Array.isArray(data);
          const count = legacy ? data.length : data.total;
          const last = legacy ? 1 : Math.max(1, Math.ceil(count / limit));
          setListError("");
          setExtended(!legacy);
          setTotal(count);
          if (page > last) {
            setPage(last);
            return;
          }
          setGames(legacy ? data : data.data);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setListError(err.message);
        }
      });
    return () => controller.abort();
  }, [search, revision, page]);

  async function action(method, id) {
    setBusy(true);
    setError("");
    try {
      const body = method == "POST" || method == "PUT" ? { title: game.title.trim(), status: game.status } : undefined;
      if (body && extended) {
        body.platformId = Number(game.platformId);
        body.genreId = Number(game.genreId);
      }
      const result = await request("/backlog" + (id == null ? "" : "/" + id), method, body);
      if (method == "GET") {
        return setGame(result);
      }
      if (method != "DELETE" || id == game.id) {
        setGame(initial);
      }
      if (method != "DELETE") {
        setSearch("");
        if (method === "POST" || search) setPage(1);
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
            disabled={busy || !games || (extended && (!!catalogError || !!genreError))}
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
            {extended && [
              ["platformId", "Platform", platforms],
              ["genreId", "Genre", genres],
            ].map(([field, label, options]) => (
              <select key={field} required aria-label={label} className="form-select w-auto"
                value={game[field] ?? ""}
                onChange={(e) => setGame({ ...game, [field]: e.target.value })}>
                <option value="">{label}</option>
                {options.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            ))}
            <button className="btn btn-dark" disabled={!game.title.trim()}>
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
        {(catalogError || (extended && genreError)) && <p role="alert" className="text-danger">
          {catalogError || genreError} <button className="btn btn-link" onClick={() => reloadCatalog(v => v + 1)}>Retry</button>
        </p>}
        {!catalogError && (
          <Platforms items={platforms} request={request} onChange={(deletedId) => {
            if (deletedId) {
              setGame((current) => Number(current.platformId) === deletedId
                ? { ...current, platformId: "" } : current);
            }
            reloadCatalog(v => v + 1);
            refresh(v => v + 1);
          }} />
        )}
        <input
          className="form-control my-4"
          type="search"
          aria-label="Search backlog"
          placeholder="Search backlog"
          value={search}
          onChange={(event) => {
            setError("");
            setPage(1);
            setSearch(event.target.value);
          }}
        />
        {error && (
          <p role="alert" className="text-danger">
            {error}
          </p>
        )}
        {listError && <p role="alert" className="text-danger">{listError}
          <button className="btn btn-link" onClick={() => refresh(v => v + 1)}>Retry</button>
        </p>}
        {!listError && !games && <p>Loading…</p>}
        {!listError && games?.length === 0 && (
          <p>{search ? "No matching games." : "Add your first game above."}</p>
        )}
        {!listError && games?.map((item) => (
          <div
            key={item.id}
            className="d-flex flex-wrap align-items-center gap-2 border-bottom py-3"
          >
            <div className="me-auto text-break">
              <strong>{item.title}</strong>
              {extended && <div className="small text-secondary">{item.platformName} · {item.genreName}</div>}
            </div>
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
            {extended && <Prices key={item.title} title={item.title} request={request} />}
          </div>
        ))}
        {extended && !listError && (
          <nav aria-label="Backlog pages" className="d-flex flex-wrap align-items-center gap-3 mt-3">
            <span className="me-auto" aria-live="polite">{total} games · Page {page} of {pages}</span>
            <button className="btn btn-outline-dark" disabled={page <= 1 || busy}
              onClick={() => setPage(page - 1)}>Previous</button>
            <button className="btn btn-outline-dark" disabled={page >= pages || busy}
              onClick={() => setPage(page + 1)}>Next</button>
          </nav>
        )}
      </main>
      <Footer />
    </>
  );
}
