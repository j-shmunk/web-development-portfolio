import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  species: "",
  habitat: "",
  rarity: "common",
  description: "",
};

async function readResponse(response, fallbackMessage) {
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(fallbackMessage);
  }

  if (!response.ok) {
    throw new Error(data.message || fallbackMessage);
  }

  return data;
}

function App() {
  const [creatures, setCreatures] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [rarityFilter, setRarityFilter] = useState("");
  const [habitatFilter, setHabitatFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [favorites, setFavorites] = useState(() => {
    try {
      const storedFavorites = JSON.parse(
        window.localStorage.getItem("creatureFavorites") || "[]",
      );
      return Array.isArray(storedFavorites) ? storedFavorites : [];
    } catch {
      return [];
    }
  });
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadCreatures(signal) {
    setLoading(true);
    setError("");

    const params = new URLSearchParams({
      search,
      rarity: rarityFilter,
      habitat: habitatFilter,
      sort: sortBy,
    });

    try {
      const response = await fetch(`/api/creatures?${params}`, { signal });
      const data = await readResponse(response, "Could not load creatures.");
      setCreatures(data);
    } catch (loadError) {
      if (!signal || !signal.aborted) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Could not load creatures.",
        );
      }
    } finally {
      if (!signal || !signal.aborted) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => loadCreatures(controller.signal),
      250,
    );

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [search, rarityFilter, habitatFilter, sortBy]);

  useEffect(() => {
    try {
      window.localStorage.setItem("creatureFavorites", JSON.stringify(favorites));
    } catch {
      setError("Favorites could not be saved in this browser.");
    }
  }, [favorites]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/creatures/${editingId}`
      : "/api/creatures";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      await readResponse(response, "Could not save this creature.");

      setFormData(emptyForm);
      setEditingId(null);
      setMessage(
        method === "PUT"
          ? "Creature updated successfully."
          : "Creature added successfully.",
      );
      await loadCreatures();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save this creature.",
      );
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(creature) {
    setEditingId(creature._id);
    setFormData({
      name: creature.name,
      species: creature.species,
      habitat: creature.habitat,
      rarity: creature.rarity,
      description: creature.description,
    });
    setMessage("");
    setError("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this creature?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/creatures/${id}`, {
        method: "DELETE",
      });
      await readResponse(response, "Could not delete this creature.");

      setMessage("Creature deleted successfully.");
      if (editingId === id) {
        cancelEdit();
      }
      await loadCreatures();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete this creature.",
      );
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setFormData(emptyForm);
    setMessage("");
    setError("");
  }

  function toggleFavorite(id) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(id)
        ? currentFavorites.filter((favoriteId) => favoriteId !== id)
        : [...currentFavorites, id],
    );
  }

  function clearFilters() {
    setSearch("");
    setRarityFilter("");
    setHabitatFilter("");
    setSortBy("name");
    setFavoritesOnly(false);
  }

  const visibleCreatures = favoritesOnly
    ? creatures.filter((creature) => favorites.includes(creature._id))
    : creatures;

  return (
    <main className="container">
      <header className="hero">
        <p className="hero-text">Creature Management</p>
        <h1>Creature Catalog</h1>
        <p>
          Explore mythical creatures, narrow your search, and keep track of
          favorites.
        </p>
      </header>

      <section className="panel" aria-labelledby="form-heading">
        <h2 id="form-heading">
          {editingId ? "Edit Creature" : "Add a Creature"}
        </h2>
        <form onSubmit={handleSubmit} className="creature-form">
          <label>
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              maxLength={100}
            />
          </label>
          <label>
            Species
            <input
              type="text"
              name="species"
              value={formData.species}
              onChange={handleChange}
              required
              maxLength={100}
            />
          </label>
          <label>
            Habitat
            <input
              type="text"
              name="habitat"
              value={formData.habitat}
              onChange={handleChange}
              required
              maxLength={100}
            />
          </label>
          <label>
            Rarity
            <select
              name="rarity"
              value={formData.rarity}
              onChange={handleChange}
              required
            >
              <option value="common">Common</option>
              <option value="uncommon">Uncommon</option>
              <option value="rare">Rare</option>
            </select>
          </label>
          <label className="wide">
            Description
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              maxLength={1000}
            />
          </label>
          <div className="form-actions wide">
            <button type="submit" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId
                  ? "Save Changes"
                  : "Add Creature"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="secondary-button"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        {message && (
          <p className="success" role="status">
            {message}
          </p>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </section>

      <section className="catalog" aria-labelledby="catalog-heading">
        <div className="catalog-header">
          <div>
            <h2 id="catalog-heading">Browse Creatures</h2>
            <p>Search by details, combine filters, or sort the collection.</p>
          </div>
          <div className="filter-grid">
            <label>
              Search
              <input
                type="search"
                placeholder="Name, species, habitat, description..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label>
              Rarity
              <select
                value={rarityFilter}
                onChange={(event) => setRarityFilter(event.target.value)}
              >
                <option value="">All rarities</option>
                <option value="common">Common</option>
                <option value="uncommon">Uncommon</option>
                <option value="rare">Rare</option>
              </select>
            </label>
            <label>
              Habitat
              <input
                type="search"
                placeholder="Filter by habitat"
                value={habitatFilter}
                onChange={(event) => setHabitatFilter(event.target.value)}
              />
            </label>
            <label>
              Sort by
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="name">Name (A to Z)</option>
                <option value="name-desc">Name (Z to A)</option>
                <option value="rarity">Rarity</option>
                <option value="newest">Recently added</option>
              </select>
            </label>
          </div>
        </div>

        <div className="catalog-actions">
          <label className="favorites-toggle">
            <input
              type="checkbox"
              checked={favoritesOnly}
              onChange={(event) => setFavoritesOnly(event.target.checked)}
            />
            Show favorites only
          </label>
          <button type="button" className="text-button" onClick={clearFilters}>
            Clear filters
          </button>
        </div>

        {loading ? (
          <p className="loading" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true" />
            Loading creatures...
          </p>
        ) : visibleCreatures.length === 0 ? (
          <p className="empty-state">
            {favoritesOnly && favorites.length === 0
              ? "You have not favorited any creatures yet."
              : "No creatures match these filters."}
          </p>
        ) : (
          <ul className="creature-list">
            {visibleCreatures.map((creature) => {
              const isFavorite = favorites.includes(creature._id);
              return (
                <li key={creature._id} className="creature-card">
                  <div className="card-heading">
                    <div>
                      <p className="species-label">{creature.species}</p>
                      <h3>{creature.name}</h3>
                    </div>
                    <span className={`rarity rarity-${creature.rarity}`}>
                      {creature.rarity}
                    </span>
                  </div>
                  <p>
                    <strong>Habitat:</strong> {creature.habitat}
                  </p>
                  <p className="description">{creature.description}</p>
                  <div className="card-actions">
                    <button
                      type="button"
                      className="favorite-button"
                      aria-pressed={isFavorite}
                      onClick={() => toggleFavorite(creature._id)}
                    >
                      {isFavorite ? "★ Favorited" : "☆ Favorite"}
                    </button>
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() => handleEdit(creature)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => handleDelete(creature._id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <footer className="footer">
        <p>Creature Catalog</p>
      </footer>
    </main>
  );
}

export default App;
