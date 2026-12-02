import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getFavourites, addFavourite, removeFavourite } from "../services/favouritesService";
import { useAuth } from "./useAuth";
import { useToast } from "../components/common/Toast";

const Ctx = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const [items, setItems] = useState([]); // [{id, place, created_at}]
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!user) { setItems([]); return; }
    setLoading(true); setError("");
    try { setItems(await getFavourites()); } catch (e) { setError(e.message || "Couldn't load favourites."); }
    setLoading(false);
  }, [user]);
  useEffect(() => { load(); }, [load]);

  const isFavorite = (placeId) => items.some((f) => f.place?.id === placeId);

  // Adds/removes through the API; returns true if now a favourite.
  const toggle = async (placeId, name = "Place") => {
    const was = isFavorite(placeId);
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
  };
  return <Ctx.Provider value={{ items, loading, error, reload: load, isFavorite, toggle }}>{children}</Ctx.Provider>;
}
export const useFavorites = () => useContext(Ctx);
export default useFavorites;
