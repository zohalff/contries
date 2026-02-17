import React from "react";
export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search countries…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ padding: "0.5rem" }}
    />
  );
}