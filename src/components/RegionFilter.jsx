import React from "react";
export default function RegionFilter({ options, value, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt === "all" ? "🌍 All regions" : opt}
        </option>
      ))}
    </select>
  );
}