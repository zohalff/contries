import { useEffect, useState, useCallback } from "react";

export default function useCountries({ search, region }) {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCountries = useCallback(() => {
    setLoading(true);
    setError(null);
    let url = "";

    if (region === "all" && (!search || search.length < 2)) {
      url = "https://restcountries.com/v3.1/all";
    } else if (search && search.length >= 2) {
      url = `https://restcountries.com/v3.1/name/${search}`;
    } else if (region !== "all") {
      url = `https://restcountries.com/v3.1/region/${region}`;
    } else {
      url = "https://restcountries.com/v3.1/all";
    }

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error("Network error");
        return r.json();
      })
      .then((data) => setCountries(Array.isArray(data) ? data : []))
      .catch((e) => setError(e.message || "Failed to fetch countries"))
      .finally(() => setLoading(false));
  }, [search, region]);

  useEffect(fetchCountries, [fetchCountries]);

  return { countries, loading, error, refetch: fetchCountries };
}