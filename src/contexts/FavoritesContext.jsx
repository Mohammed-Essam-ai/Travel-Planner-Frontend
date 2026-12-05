import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { getFavourites, addFavourite, removeFavourite } from "../services/favouritesService";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

export const FavoritesContext = createContext(null);

// The user's favourite places (GET/POST/DELETE /favourites/…), shared by every heart button.
export function FavoritesProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const toast = useToast();
  const [items, setItems] = useState([]); // [{id, place, created_at}]
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!isAuthenticated) { setItems([]); setError(""); return; }
    setLoading(true); setError("");
    try { setItems(await getFavourites()); } catch (e) { setError(e.message || "Couldn't load favourites."); }
    setLoading(false);
  }, [isAuthenticated]);
  useEffect(() => { load(); }, [load]);

  const isFavorite = useCallback((placeId) => items.some((f) => f.place?.id === placeId), [items]);

  // Adds/removes through the API; resolves to whether the place is a favourite afterwards.
  const toggle = useCallback(async (placeId, name = "Place") => {
    const was = items.some((f) => f.place?.id === placeId);
    try {
      if (was) {
        await removeFavourite(placeId);
        setItems((p) => p.filter((f) => f.place?.id !== placeId));
        toast(`${name} removed from favourites`, "info");
      } else {
        const fav = await addFavourite(placeId);
        setItems((p) => (p.some((f) => f.place?.id === placeId) ? p : [fav, ...p]));
        toast(`${name} saved to favourites`);
      }
      return !was;
    } catch (e) {
      toast(e.message || "Couldn't update favourites", "error");
      return was;
    }
  }, [items, toast]);

  const value = useMemo(() => ({ items, loading, error, reload: load, isFavorite, toggle }), [items, loading, error, load, isFavorite, toggle]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
