import { useEffect, useMemo, useState } from "react";

const STORAGE_KEYS = {
  favorites: "superfly11-favorites",
  comparison: "superfly11-comparison",
  designs: "superfly11-designs",
};

function readStoredArray(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function formatEditionDate(date) {
  return new Date(date).toLocaleDateString(undefined, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function persistArray(key, value, setStorageError) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    setStorageError("");
  } catch {
    setStorageError("Browser storage is unavailable. Favorites, comparisons, and saved designs may not persist.");
  }
}

function BootIllustration({ colors, label }) {
  const [primary, secondary, accent] = colors.map((color) => color.hex);

  return (
    <svg
      className="boot-illustration"
      viewBox="0 0 360 190"
      role="img"
      aria-label={`${label} illustrative boot graphic`}
    >
      <ellipse cx="187" cy="158" rx="145" ry="12" fill="#14171b" opacity=".1" />
      <path
        d="M37 134c18-4 33-10 45-23l37-41 27 9 23 30 55 18 42 4c18 2 28 9 30 20l-7 11H57c-16 0-25-10-20-28Z"
        fill={primary}
        stroke="#101316"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="m120 72 22-35c8-12 24-17 37-10l20 12 23 59-35 22-43-31Z"
        fill={secondary}
        stroke="#101316"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="m155 39 15-19c8-10 19-13 30-7l16 9-17 28-23-9Z"
        fill={accent}
        stroke="#101316"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="m91 119 35-30m-20 38 39-35m4 10 15-13m4 21 15-11" fill="none" stroke="#f8f8f3" strokeWidth="4" strokeLinecap="round" opacity=".85" />
      <path d="M48 146h258" stroke="#f8f8f3" strokeWidth="5" strokeLinecap="round" />
      <path d="m87 157-8 12m47-12-7 12m57-12-6 12m50-12-5 12m47-12-4 12" stroke="#161a1e" strokeWidth="5" strokeLinecap="round" />
      <circle cx="181" cy="84" r="13" fill="#f8f8f3" opacity=".9" />
      <path d="m176 84 4 4 7-9" fill="none" stroke="#161a1e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ColorSwatches({ colors }) {
  return (
    <div className="swatch-row" aria-label="Color palette">
      {colors.map((color) => (
        <span className="swatch" key={`${color.label}-${color.hex}`}>
          <span className="swatch-dot" style={{ backgroundColor: color.hex }} />
          <span>{color.label}</span>
        </span>
      ))}
    </div>
  );
}

function ColorwayCard({
  colorway,
  favorite,
  compared,
  compareDisabled,
  onFavorite,
  onCompare,
}) {
  return (
    <article className="colorway-card">
      <div className="art-stage">
        <BootIllustration colors={colorway.colors} label={colorway.name} />
        <span className={`status-pill status-${colorway.status.toLowerCase()}`}>
          {colorway.status}
        </span>
      </div>
      <div className="card-content">
        <p className="eyebrow">{colorway.pack}</p>
        <h3>{colorway.name}</h3>
        <p className="colorway-description">{colorway.description}</p>
        <ColorSwatches colors={colorway.colors} />
        <dl className="colorway-details">
          <div>
            <dt>{colorway.status === "Released" ? "Release" : "First reported"}</dt>
            <dd>{formatEditionDate(colorway.date)}</dd>
          </div>
          <div>
            <dt>Edition</dt>
            <dd>{colorway.athlete || "General release"}</dd>
          </div>
        </dl>
        <div className="card-actions">
          <button
            className="button button-outline"
            type="button"
            onClick={() => onCompare(colorway.slug)}
            aria-pressed={compared}
            disabled={!compared && compareDisabled}
          >
            {compared ? "On compare board" : "Compare"}
          </button>
          <button
            className="button button-quiet"
            type="button"
            onClick={() => onFavorite(colorway.slug)}
            aria-pressed={favorite}
          >
            {favorite ? "Saved" : "Save"}
          </button>
        </div>
        <a className="source-link" href={colorway.sourceUrl} target="_blank" rel="noreferrer">
          Source: {colorway.sourceName}
        </a>
      </div>
    </article>
  );
}

function ComparisonDialog({ colorways, onClose, onRemove }) {
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="comparison-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="comparison-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">Side-by-side view</p>
            <h2 id="comparison-title">Compare colorways</h2>
          </div>
          <button className="close-button" type="button" onClick={onClose} aria-label="Close comparison">
            Close
          </button>
        </div>
        <div className="comparison-grid">
          {colorways.map((colorway) => (
            <article className="comparison-item" key={colorway.slug}>
              <BootIllustration colors={colorway.colors} label={colorway.name} />
              <h3>{colorway.name}</h3>
              <p>{colorway.pack}</p>
              <ColorSwatches colors={colorway.colors} />
              <dl className="colorway-details">
                <div><dt>Edition</dt><dd>{colorway.athlete || "General release"}</dd></div>
                <div><dt>{colorway.status === "Released" ? "Release" : "First reported"}</dt><dd>{formatEditionDate(colorway.date)}</dd></div>
                <div><dt>Status</dt><dd>{colorway.status}</dd></div>
              </dl>
              <button className="text-button" type="button" onClick={() => onRemove(colorway.slug)}>
                Remove from comparison
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

const INITIAL_PALETTE = [
  { label: "Upper", hex: "#E8E7DE" },
  { label: "Swoosh", hex: "#E8542F" },
  { label: "Sole", hex: "#252A30" },
];

function ColorStudio({ designs, onSave, onDelete }) {
  const [name, setName] = useState("");
  const [colors, setColors] = useState(INITIAL_PALETTE);
  const [message, setMessage] = useState("");

  function updateColor(index, hex) {
    setColors((current) => current.map((color, colorIndex) =>
      colorIndex === index ? { ...color, hex } : color,
    ));
  }

  function saveDesign(event) {
    event.preventDefault();
    if (!name.trim()) {
      setMessage("Enter a name for your colorway before saving.");
      return;
    }
    onSave({ id: `custom-${Date.now()}`, name: name.trim(), colors });
    setMessage("Your design is saved in this browser.");
    setName("");
  }

  return (
    <section className="studio panel" aria-labelledby="studio-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Make it yours</p>
          <h2 id="studio-title">Colorway studio</h2>
          <p>Build and save a personal palette. Saved concepts stay in this browser.</p>
        </div>
        <div className="studio-preview">
          <BootIllustration colors={colors} label="Your custom design" />
        </div>
      </div>
      <form className="studio-form" onSubmit={saveDesign}>
        <label className="design-name">
          Design name
          <input value={name} onChange={(event) => setName(event.target.value)} maxLength={60} placeholder="e.g. Matchday sunset" />
        </label>
        {colors.map((color, index) => (
          <label className="color-input" key={color.label}>
            {color.label}
            <input type="color" value={color.hex} onChange={(event) => updateColor(index, event.target.value)} />
            <span>{color.hex.toUpperCase()}</span>
          </label>
        ))}
        <button className="button button-primary save-design" type="submit">Save palette</button>
      </form>
      {message && <p className="studio-message" role="status">{message}</p>}
      {designs.length > 0 && (
        <div className="saved-designs">
          <h3>Your saved concepts</h3>
          <div className="saved-design-grid">
            {designs.map((design) => (
              <article className="saved-design" key={design.id}>
                <BootIllustration colors={design.colors} label={design.name} />
                <div><strong>{design.name}</strong><ColorSwatches colors={design.colors} /></div>
                <button className="text-button" type="button" onClick={() => onDelete(design.id)}>Delete</button>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default function App() {
  const [colorways, setColorways] = useState([]);
  const [search, setSearch] = useState("");
  const [pack, setPack] = useState("");
  const [athlete, setAthlete] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("date-desc");
  const [favorites, setFavorites] = useState(() => readStoredArray(STORAGE_KEYS.favorites));
  const [comparison, setComparison] = useState(() => readStoredArray(STORAGE_KEYS.comparison));
  const [designs, setDesigns] = useState(() => readStoredArray(STORAGE_KEYS.designs));
  const [catalogCache, setCatalogCache] = useState([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [storageError, setStorageError] = useState("");
  const [showComparison, setShowComparison] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ search, pack, athlete, status, sort });
    setIsLoading(true);
    setError("");

    fetch(`/api/colorways?${params}`, { signal: controller.signal })
      .then(async (response) => {
        const responseText = await response.text();
        let body;
        try {
          body = responseText ? JSON.parse(responseText) : null;
        } catch {
          throw new Error(`The catalog API returned an invalid response (${response.status}).`);
        }
        if (!response.ok) {
          throw new Error((body && body.message) || `The catalog request failed (${response.status}).`);
        }
        if (!Array.isArray(body)) {
          throw new Error("The catalog API returned an unexpected response.");
        }
        return body;
      })
      .then((items) => {
        setColorways(items);
        setCatalogCache((current) => {
          const bySlug = new Map(current.map((item) => [item.slug, item]));
          items.forEach((item) => bySlug.set(item.slug, item));
          return [...bySlug.values()];
        });
      })
      .catch((fetchError) => {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message || "The colorway catalog could not be loaded.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [search, pack, athlete, status, sort, retryCount]);

  useEffect(() => {
    persistArray(STORAGE_KEYS.favorites, favorites, setStorageError);
  }, [favorites]);

  useEffect(() => {
    persistArray(STORAGE_KEYS.comparison, comparison, setStorageError);
  }, [comparison]);

  useEffect(() => {
    persistArray(STORAGE_KEYS.designs, designs, setStorageError);
  }, [designs]);

  const visibleColorways = useMemo(
    () => favoritesOnly
      ? colorways.filter((colorway) => favorites.includes(colorway.slug))
      : colorways,
    [colorways, favorites, favoritesOnly],
  );
  const comparisonColorways = useMemo(
    () => comparison
      .map((slug) => catalogCache.find((colorway) => colorway.slug === slug))
      .filter(Boolean),
    [catalogCache, comparison],
  );
  const packs = useMemo(
    () => [...new Set(catalogCache.map((colorway) => colorway.pack))].sort(),
    [catalogCache],
  );
  const athletes = useMemo(
    () => [...new Set(catalogCache.map((colorway) => colorway.athlete).filter(Boolean))].sort(),
    [catalogCache],
  );
  const releasedCount = catalogCache.filter((colorway) => colorway.status === "Released").length;

  function toggleFavorite(slug) {
    setFavorites((current) => current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [...current, slug],
    );
  }

  function toggleComparison(slug) {
    setComparison((current) => current.includes(slug)
      ? current.filter((item) => item !== slug)
      : current.length < 3 ? [...current, slug] : current,
    );
  }

  function saveDesign(design) {
    setDesigns((current) => [design, ...current]);
  }

  function deleteDesign(id) {
    setDesigns((current) => current.filter((design) => design.id !== id));
  }

  function clearFilters() {
    setSearch("");
    setPack("");
    setAthlete("");
    setStatus("");
    setFavoritesOnly(false);
    setSort("date-desc");
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-content">
          <a className="brand" href="#" aria-label="Mercurial archive home">
            <span className="brand-mark">M</span>
            <span>THE MERCURIAL ARCHIVE</span>
          </a>
          <span className="header-note">2026 SUPERFLY 11 COLORWAYS</span>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <p className="eyebrow">Built for speed. Collected by color.</p>
            <h1>Find your next<br /><span>game-changing</span> shade.</h1>
            <p className="hero-description">
              Explore the 2026 Mercurial Superfly 11 releases, signature editions, and reported drops.
              Search the archive, build a comparison, or create a palette of your own.
            </p>
            <a className="button button-primary hero-link" href="#catalog">Explore the archive <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art">
            <div className="hero-art-orbit" />
            <BootIllustration
              colors={[
                { label: "Volt", hex: "#D6FA33" },
                { label: "Orange", hex: "#F15D35" },
                { label: "Black", hex: "#22272C" },
              ]}
              label="Mercurial-inspired illustration"
            />
            <span className="hero-art-label">SUPERFLY 11 / 2026</span>
          </div>
          <div className="hero-stats" aria-label="Catalog summary">
            <div><strong>{catalogCache.length || "--"}</strong><span>documented editions</span></div>
            <div><strong>{releasedCount || "--"}</strong><span>reported released</span></div>
            <div><strong>03</strong><span>slots on compare board</span></div>
          </div>
        </section>

        <section className="catalog-section" id="catalog">
          <div className="container">
            <div className="section-heading catalog-heading">
              <div>
                <p className="eyebrow">The 2026 archive</p>
                <h2>Every shade tells a story.</h2>
                <p>Find editions by name, pack, signature player, or release status.</p>
              </div>
              <button
                className="button button-outline compare-open"
                type="button"
                onClick={() => setShowComparison(true)}
                disabled={comparisonColorways.length === 0}
              >
                Compare board <span className="count-badge">{comparisonColorways.length}</span>
              </button>
            </div>

            <div className="filter-panel">
              <label className="search-field">
                <span>Search colorways</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Try a pack, color, or player"
                />
              </label>
              <label>
                Pack
                <select value={pack} onChange={(event) => setPack(event.target.value)}>
                  <option value="">All packs</option>
                  {packs.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
              <label>
                Signature player
                <select value={athlete} onChange={(event) => setAthlete(event.target.value)}>
                  <option value="">All editions</option>
                  {athletes.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
              <label>
                Source status
                <select value={status} onChange={(event) => setStatus(event.target.value)}>
                  <option value="">All statuses</option>
                  <option value="Released">Released</option>
                  <option value="Reported">Reported / unconfirmed</option>
                </select>
              </label>
              <label>
                Sort by
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="date-desc">Newest first</option>
                  <option value="date-asc">Oldest first</option>
                  <option value="name-asc">Name A-Z</option>
                  <option value="name-desc">Name Z-A</option>
                </select>
              </label>
              <label className="favorites-filter">
                <input
                  type="checkbox"
                  checked={favoritesOnly}
                  onChange={(event) => setFavoritesOnly(event.target.checked)}
                />
                <span>Saved only</span>
              </label>
              <button className="text-button clear-filters" type="button" onClick={clearFilters}>
                Clear filters
              </button>
            </div>

            {error && (
              <div className="error-banner" role="alert">
                <strong>Could not load the catalog.</strong>
                <span>{error}</span>
                <button className="text-button" type="button" onClick={() => setRetryCount((count) => count + 1)}>
                  Retry
                </button>
              </div>
            )}
            {storageError && <p className="storage-warning" role="alert">{storageError}</p>}
            {isLoading ? (
              <div className="loading" role="status"><span className="spinner" />Loading colorways...</div>
            ) : visibleColorways.length > 0 ? (
              <div className="colorway-grid">
                {visibleColorways.map((colorway) => (
                  <ColorwayCard
                    key={colorway.slug}
                    colorway={colorway}
                    favorite={favorites.includes(colorway.slug)}
                    compared={comparison.includes(colorway.slug)}
                    compareDisabled={comparison.length >= 3}
                    onFavorite={toggleFavorite}
                    onCompare={toggleComparison}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <strong>{favoritesOnly ? "No saved colorways yet." : "No matching editions."}</strong>
                <span>{favoritesOnly ? "Save a card to build your personal archive." : "Try another search or clear the filters."}</span>
                <button className="button button-outline" type="button" onClick={clearFilters}>Show all editions</button>
              </div>
            )}
            <p className="catalog-note">
              Status reflects the cited reporting, not a live Nike inventory feed. Palette swatches are visual interpretations, not official product color codes.
            </p>
          </div>
        </section>

        <div className="container studio-container">
          <ColorStudio designs={designs} onSave={saveDesign} onDelete={deleteDesign} />
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <span>Independent student catalog. Not affiliated with or endorsed by Nike.</span>
          <a href="#catalog">Back to archive ↑</a>
        </div>
      </footer>

      {comparisonColorways.length > 0 && showComparison && (
        <ComparisonDialog
          colorways={comparisonColorways}
          onClose={() => setShowComparison(false)}
          onRemove={toggleComparison}
        />
      )}
    </>
  );
}
