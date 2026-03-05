// import React from "react";

// Task: Build a SearchComponent that fetches search results from an API as the user types into an input field.
// Implement debouncing  to limit API calls.

// Requirements:

// An input field for search queries.
// Display “Searching…” when a debounced search is active.
// Display search results (mocked or from a simple API like JSONPlaceholder users filtered by name).
// Use useEffect to handle the debounced API call.
// The API call should only be made ~500ms after the user stops typing.
// Manage loading and results states appropriately

import { useEffect, useState } from "react";
import { FRUITS } from "../data";

export function SearchComponent() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    const debounceTime = setTimeout(() => {
      const fetchData = async () => {
        if (!trimmed) {
          setResult([]);
          setIsSearching(false);
          return;
        }
        setIsSearching(true);
        await new Promise((res) => setTimeout(res, 200));
        const filtered = FRUITS.filter((fruit) =>
          fruit.toLowerCase().includes(trimmed.toLowerCase()),
        );
        setResult(filtered);
        setIsSearching(false);
      };
      fetchData();
    }, 500);
    return () => clearTimeout(debounceTime);
  }, [query]);

  return (
    <div>
      <h1>Search Fruits</h1>
      <input
        type="text"
        placeholder="type name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {isSearching && <p> Searching...</p>}

      <ul>
        {result.map((Fruits) => (
          <li key={Fruits}> {Fruits} </li>
        ))}
      </ul>
    </div>
  );
}
