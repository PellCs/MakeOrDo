import { useState } from "react";
import { groups } from "./options.js";
import { drawFace } from "./face.js";

const isRange = o => Array.isArray(o) && typeof o[0] === "number";
const choices = o => (Array.isArray(o) ? o : Object.keys(o));
const fields = Object.values(groups).flatMap(Object.entries);
const start = Object.fromEntries(fields.map(([k, [, o]]) => [k, isRange(o) ? o[2] : choices(o)[0]]));
const kept = ["found","cover","conceal","lip","blush","lash","occasion","season","age","type","verdict"];

export default function App() {
  const [look, setLook] = useState(start);
  const [bare, setBare] = useState(false);
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState("");

  function save() {
    if (!ok) return setMsg("Tick the box first to save.");
    try {
      const list = JSON.parse(localStorage.getItem("looks") || "[]");
      list.push(Object.fromEntries(kept.map(k => [k, look[k]])));
      localStorage.setItem("looks", JSON.stringify(list));
      setMsg(`Saved. ${list.length} look(s) on this device.`);
    } catch { setMsg("This browser blocked saving."); }
  }
  function wipe() {
    try { localStorage.removeItem("looks"); setMsg("Saved looks deleted."); }
    catch { setMsg("This browser blocked access."); }
  }

  return (
    <main>
      <section id="stage">
        <h1>MakeOrDo</h1>
        <svg viewBox="0 0 300 380" role="img" aria-label="Model preview"
          dangerouslySetInnerHTML={{ __html: drawFace(look, bare) }} />
        <button onClick={() => setBare(!bare)}>{bare ? "Show with makeup" : "Show without makeup"}</button>
      </section>
      <section>
        {Object.entries(groups).map(([title, items]) => (
          <fieldset key={title}>
            <legend>{title}</legend>
            {Object.entries(items).map(([k, [name, o]]) => {
              const set = e => setLook({ ...look, [k]: e.target.value });
              return (
                <label key={k}>{name}
                  {isRange(o)
                    ? <input type="range" min={o[0]} max={o[1]} value={look[k]} onChange={set} />
                    : <select value={look[k]} onChange={set}>{choices(o).map(c => <option key={c}>{c}</option>)}</select>}
                </label>
              );
            })}
          </fieldset>
        ))}
        <label className="check"><input type="checkbox" checked={ok} onChange={e => setOk(e.target.checked)} /> Save this look and my answers on this device</label>
        <button onClick={save}>Save look</button>
        <button onClick={wipe}>Delete saved looks</button>
        <p role="status">{msg}</p>
      </section>
    </main>
  );
}
