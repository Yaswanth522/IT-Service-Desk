import { createContext, useCallback, useContext, useState } from "react";

const SearchContext = createContext(null);

/** Opens the knowledge search dialog from anywhere, optionally asking a question straight away. */
export function SearchProvider({ children }) {
  const [state, setState] = useState({ open: false, initialQuery: "" });
  const openSearch = useCallback((initialQuery = "") => setState({ open: true, initialQuery }), []);
  const closeSearch = useCallback(() => setState({ open: false, initialQuery: "" }), []);

  return (
    <SearchContext.Provider value={{ ...state, openSearch, closeSearch }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  return useContext(SearchContext);
}
