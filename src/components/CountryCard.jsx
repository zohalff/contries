import React from "react";
export default function CountryCard({ country }) {
  const name = country.name?.common || "No name";
  const region = country.region || "Unknown";
  const pop = country.population?.toLocaleString() || "N/A";
  const flag = country.flags?.png || country.flags?.svg || "";

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "0.5rem",
        minWidth: 200,
        maxWidth: 270,
      }}
    >
      <img src={flag} alt={`${name} flag`} width={90} />
      <h2 style={{ margin: "0.5rem 0" }}>{name}</h2>
      <p>Region: {region}</p>
      <p>Population: {pop}</p>
    </div>
  );
}