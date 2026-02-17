import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import RegionFilter from "./components/RegionFilter";
import CountryCard from "./components/CountryCard";
import useCountries from "./hooks/useCountries";

const REGIONS = ["all", "Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function App() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");

  const {
    countries,
    loading,
    error,
    refetch,
  } = useCountries({ search, region });

  return (
    <div>
      <h1>Countries Explorer</h1>
      <div style={{ display: "flex", gap: "1rem" }}>
        <SearchBar value={search} onChange={setSearch} />
        <RegionFilter options={REGIONS} value={region} onChange={setRegion} />
      </div>
      {loading ? (
        <p>Loading countries...</p>
      ) : error ? (
        <div>
          <p>Error: {error}</p>
          <button onClick={refetch}>Retry</button>
        </div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          {countries.length === 0 ? (
            <p>No results found.</p>
          ) : (
            countries.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))
          )}
        </div>
      )}
    </div>
  );
}