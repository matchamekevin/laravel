import React, { useState } from "react";
import "../styles/CountrySelector.css";

const countries = [
  { code: "TG", name: "Togo", flag: "/flags/tg.png" },
  { code: "NI", name: "Niger", flag: "/flags/ni.png" },
  { code: "CI", name: "Côte d’Ivoire", flag: "/flags/co.png" },
  { code: "BJ", name: "Bénin", flag: "/flags/be.png" },
  { code: "Bk", name: "Burkina", flag: "/flags/bk.png" },
];

export default function CountrySelector({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const selected = countries.find((c) => c.code === value);

  return (
    <div className="country-selector">
      <div className="selected" onClick={() => setOpen(!open)}>
        <img src={selected.flag} alt={selected.name} className="flag" />
        <span>{selected.name}</span>
        <span className="arrow">{open ? "▲" : "▼"}</span>
      </div>
      {open && (
        <ul className="dropdown">
          {countries.map((c) => (
            <li key={c.code} onClick={() => { onChange(c.code); setOpen(false); }}>
              <img src={c.flag} alt={c.name} className="flag" />
              <span>{c.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}