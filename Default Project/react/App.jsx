/* App.jsx — root state and composition of all sections */
(function () {
  const { useEffect, useMemo, useState } = React;
  const D = window.chaneeelswapData;
  const U = window.chaneeelswapUtils;
  const { Icon } = window.chaneeelswapIcons;

  const DEFAULT_FILTERS = {
    query: "",
    price: "All",
    niche: "All",
    language: "All",
    country: "All",
    monetization: "All",
    sort: "featured",
    minSubs: null,
    maxSubs: null,
    minAge: null
  };

  function filterChannels(channels, filters, tab) {
    let list = channels.filter(function (c) {
      const q = filters.query.trim().toLowerCase();
      if (q && !(c.name.toLowerCase().includes(q) || c.niche.toLowerCase().includes(q) || (c.handle || "").toLowerCase().includes(q))) return false;
      if (filters.niche !== "All" && c.niche !== filters.niche) return false;
      if (filters.language !== "All" && c.language !== filters.language) return false;
      if (filters.country !== "All" && c.country !== filters.country) return false;
      if (filters.monetization !== "All" && (filters.monetization === "Monetized" ? !c.monetized : c.monetized)) return false;
      if (filters.minSubs && c.subscribers < filters.minSubs) return false;
      if (filters.maxSubs && c.subscribers > filters.maxSubs) return false;
      if (filters.minAge && c.ageYears < filters.minAge) return false;

      if (filters.price !== "All") {
        if (filters.price === "0-200" && c.price >= 200) return false;
        if (filters.price === "200-500" && !(c.price >= 200 && c.price <= 500)) return false;
        if (filters.price === "500-1000" && !(c.price >= 500 && c.price <= 1000)) return false;
        if (filters.price === "1000+" && c.price < 1000) return false;
      }

      if (tab === "instant" && !c.instant) return false;
      if (tab === "verified" && !c.verified) return false;
      return true;
    });

    const sorters = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      "subs-desc": (a, b) => b.subscribers - a.subscribers,
      "age-desc": (a, b) => b.ageYears - a.ageYears,
      featured: (a, b) => Number(b.recommended) - Number(a.recommended) || Number(b.verified) - Number(a.verified)
    };
    list = list.slice().sort(sorters[filters.sort] || sorters.featured);
    if (tab === "sellers") list = list.slice().sort((a, b) => b.monthlyRevenue - a.monthlyRevenue || b.price - a.price);
    return list;
  }

  window.CS = window.CS || {};

  function App() {
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const [activeTab, setActiveTab] = useState("featured");
    const [cart, setCart] = useState(function () { return U.safeRead("cs_cart", []); });
    const [favorites, setFavorites] = useState(function () { return U.safeRead("cs_favorites", []); });
    const [cartOpen, setCartOpen] = useState(false);
    const [detail, setDetail] = useState(null);
    const [authMode, setAuthMode] = useState(null);
    const [toast, setToast] = useState(null);

    useEffect(function () { U.safeWrite("cs_cart", cart); }, [cart]);
    useEffect(function () { U.safeWrite("cs_favorites", favorites); }, [favorites]);
    useEffect(function () {
      if (!toast) return;
      const t = setTimeout(function () { setToast(null); }, 3000);
      return function () { clearTimeout(t); };
    }, [toast]);

    const visible = useMemo(function () {
      return filterChannels(D.channels, filters, activeTab);
    }, [filters, activeTab]);

    function notify(message) { setToast(message); }

    function addToCart(channel) {
      setCart(function (prev) {
        if (prev.some((c) => c.id === channel.id)) {
          notify(channel.name + " is already in your cart");
          return prev;
        }
        notify(channel.name + " added to cart");
        return prev.concat([channel]);
      });
      setCartOpen(true);
    }

    function removeFromCart(id) {
      setCart(function (prev) { return prev.filter((c) => c.id !== id); });
    }

    function toggleFavorite(id) {
      setFavorites(function (prev) {
        const exists = prev.includes(id);
        notify(exists ? "Removed from favorites" : "Saved to favorites");
        return exists ? prev.filter((x) => x !== id) : prev.concat([id]);
      });
    }

    function selectCategory(cat) {
      setFilters(Object.assign({}, DEFAULT_FILTERS, cat.filter));
      setActiveTab("featured");
      notify("Showing: " + cat.label);
      const el = document.getElementById("catalog");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }

    function saveSearch() {
      const saved = U.safeRead("cs_saved_searches", []);
      U.safeWrite("cs_saved_searches", saved.concat([{ filters: filters, tab: activeTab, at: Date.now() }]));
      notify("Search saved to your profile");
    }

    return (
      <>
        <window.CS.Header
          cartCount={cart.length}
          onOpenCart={() => setCartOpen(true)}
          onOpenAuth={setAuthMode}
        />

        <main>
          <window.CS.Hero />
          <window.CS.Filters
            filters={filters}
            onChange={setFilters}
            onReset={() => { setFilters(DEFAULT_FILTERS); setActiveTab("featured"); }}
            onSaveSearch={saveSearch}
            activeTab={activeTab}
            onTab={setActiveTab}
            resultCount={visible.length}
          />
          <window.CS.ChannelGrid
            channels={visible}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onAddToCart={addToCart}
            onOpenDetail={setDetail}
            onReset={() => { setFilters(DEFAULT_FILTERS); setActiveTab("featured"); }}
          />
          <window.CS.CategoryTiles onSelectCategory={selectCategory} />
          <window.CS.HowItWorks onExplore={() => document.getElementById("catalog").scrollIntoView({ behavior: "smooth" })} />
          <window.CS.Faq />
          <div id="reviews"><window.CS.Reviews /></div>
          <window.CS.ComparisonTable />
          <window.CS.SeoContent />
        </main>

        <window.CS.Footer onOpenCart={() => setCartOpen(true)} />

        <window.CS.CartDrawer
          open={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onClear={() => setCart([])}
          onOrderComplete={() => notify("Escrow order created — check your email for next steps")}
        />

        <window.CS.ChannelModal
          channel={detail}
          onClose={() => setDetail(null)}
          onAddToCart={addToCart}
        />

        <window.CS.AuthModal
          mode={authMode}
          onChangeMode={setAuthMode}
          onClose={() => setAuthMode(null)}
          onSubmit={notify}
        />

        {toast && (
          <div className="toast" role="status">
            <Icon name="check" size={16} /> {toast}
          </div>
        )}
      </>
    );
  }

  window.chaneeelswapApp = {
    mount: function (el) {
      ReactDOM.createRoot(el).render(React.createElement(App));
    }
  };
})();
