"use client";

import {
  Activity,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileText,
  Globe2,
  Home,
  Inbox,
  LayoutGrid,
  Lock,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Share2,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

type Page = {
  id: number;
  title: string;
  section: string;
  excerpt: string;
  updated: string;
  views: number;
  icon: string;
  status?: "Public" | "Private";
};

const pages: Page[] = [
  { id: 1, title: "Welcome to Atlas", section: "Getting started", excerpt: "Everything you need to find your way around the workspace.", updated: "2 min ago", views: 284, icon: "✦", status: "Private" },
  { id: 2, title: "Our mission & values", section: "Company", excerpt: "The principles that guide how we build and work together.", updated: "Yesterday", views: 193, icon: "◎" },
  { id: 3, title: "New team member guide", section: "Getting started", excerpt: "Your first week, the people to meet, and tools to set up.", updated: "3 days ago", views: 412, icon: "↗" },
  { id: 4, title: "How we ship products", section: "Product", excerpt: "Our process from early discovery through launch and iteration.", updated: "May 28", views: 351, icon: "◇" },
  { id: 5, title: "Engineering handbook", section: "Engineering", excerpt: "Architecture, pull requests, deployments, and on-call rituals.", updated: "May 24", views: 529, icon: "{ }" },
  { id: 6, title: "Customer support playbook", section: "Support", excerpt: "How to respond with clarity, empathy, and useful next steps.", updated: "May 19", views: 167, icon: "♡", status: "Public" },
];

const tree = [
  { name: "Getting started", icon: Sparkles, children: ["Welcome to Atlas", "New team member guide"] },
  { name: "Company", icon: Users, children: ["Our mission & values", "Team directory", "Benefits & time off"] },
  { name: "Product", icon: LayoutGrid, children: ["How we ship products", "Product principles", "Roadmap"] },
  { name: "Engineering", icon: Activity, children: ["Engineering handbook", "Architecture", "Deployments"] },
  { name: "Support", icon: CircleHelp, children: ["Customer support playbook", "Escalation guide"] },
];

export default function HomePage() {
  const [activeView, setActiveView] = useState<"home" | "analytics">("home");
  const [activePage, setActivePage] = useState<Page>(pages[0]);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [starred, setStarred] = useState(false);
  const [saved, setSaved] = useState(true);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term ? pages.filter((page) => `${page.title} ${page.section} ${page.excerpt}`.toLowerCase().includes(term)) : pages;
  }, [query]);

  function openPage(page: Page) {
    setActivePage(page);
    setActiveView("home");
    setSearchOpen(false);
    setMobileNav(false);
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileNav ? "is-open" : ""}`}>
        <div className="brand-row">
          <div className="brand-mark"><span>A</span></div>
          <div><strong>Atlas</strong><small>Northstar Inc.</small></div>
          <button className="icon-button close-mobile" aria-label="Close navigation" onClick={() => setMobileNav(false)}><X size={19} /></button>
        </div>

        <button className="search-trigger" onClick={() => setSearchOpen(true)}>
          <Search size={17} /><span>Search anything</span><kbd>⌘ K</kbd>
        </button>

        <nav className="primary-nav" aria-label="Workspace">
          <button className={activeView === "home" ? "active" : ""} onClick={() => { setActiveView("home"); setMobileNav(false); }}><Home size={18} /> Home</button>
          <button><Inbox size={18} /> Inbox <span className="nav-count">3</span></button>
          <button><Clock3 size={18} /> Recent</button>
          <button><Star size={18} /> Starred</button>
          <button className={activeView === "analytics" ? "active" : ""} onClick={() => { setActiveView("analytics"); setMobileNav(false); }}><BarChart3 size={18} /> Analytics</button>
        </nav>

        <div className="tree-header"><span>Knowledge</span><button aria-label="Add section"><Plus size={16} /></button></div>
        <div className="page-tree">
          {tree.map((group, index) => (
            <div className="tree-group" key={group.name}>
              <button className="tree-parent"><ChevronDown size={14} /><group.icon size={17} /><span>{group.name}</span></button>
              <div className="tree-children">
                {group.children.map((child) => {
                  const page = pages.find((item) => item.title === child);
                  return <button key={child} className={activePage.title === child && activeView === "home" ? "selected" : ""} onClick={() => page && openPage(page)}><FileText size={15} />{child}</button>;
                })}
              </div>
              {index === 1 && <div className="tree-divider" />}
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <button><Settings size={17} /> Settings</button>
          <div className="profile"><div className="avatar">JM</div><div><strong>Jamie Morgan</strong><small>jamie@northstar.co</small></div><MoreHorizontal size={18} /></div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <button className="icon-button menu-button" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Menu size={21} /></button>
          <div className="breadcrumbs"><BookOpen size={16} /><span>Knowledge</span><ChevronRight size={14} /><strong>{activeView === "analytics" ? "Analytics" : activePage.section}</strong></div>
          <div className="topbar-actions">
            <span className="saved-state"><Check size={14} /> {saved ? "Saved" : "Editing"}</span>
            <button className="icon-button" aria-label="More options"><MoreHorizontal size={20} /></button>
            <button className="share-button"><Share2 size={16} /> Share</button>
          </div>
        </header>

        {activeView === "home" ? (
          <div className="content-scroll">
            <article className="document">
              <div className="doc-toolbar">
                <button className={starred ? "starred" : ""} onClick={() => setStarred(!starred)}><Star size={17} fill={starred ? "currentColor" : "none"} /> {starred ? "Starred" : "Add to favorites"}</button>
                <button><Clock3 size={17} /> Updated {activePage.updated}</button>
              </div>

              <div className="doc-icon">{activePage.icon}</div>
              <div className="doc-heading">
                <h1>{activePage.title}</h1>
                <p>{activePage.excerpt}</p>
              </div>

              <div className="meta-strip">
                <div className="author-stack"><span className="mini-avatar coral">JM</span><span className="mini-avatar blue">AK</span><span className="mini-avatar gold">SR</span></div>
                <span>Edited by Jamie Morgan</span>
                <span className="dot">·</span>
                <span>{activePage.views.toLocaleString()} views</span>
                <span className="visibility">{activePage.status === "Public" ? <Globe2 size={14} /> : <Lock size={14} />}{activePage.status ?? "Private"}</span>
              </div>

              <div className="callout">
                <Sparkles size={20} />
                <div><strong>Welcome, we’re glad you’re here.</strong><p>This space is the shared memory of Northstar. Start with the essentials below, then wander wherever curiosity takes you.</p></div>
              </div>

              <section className="doc-section">
                <h2>Start here</h2>
                <p>A few useful places to help you understand who we are, how we work, and where to find the things you need.</p>
                <div className="link-cards">
                  {pages.slice(1, 4).map((page) => (
                    <button className="link-card" key={page.id} onClick={() => openPage(page)}>
                      <span className="card-icon">{page.icon}</span>
                      <span><strong>{page.title}</strong><small>{page.excerpt}</small></span>
                      <ChevronRight size={18} />
                    </button>
                  ))}
                </div>
              </section>

              <section className="doc-section split-section">
                <div><h2>How we use Atlas</h2><p>Documentation should make work lighter. Write for the next person, keep pages current, and link to the source rather than duplicating knowledge.</p></div>
                <div className="principle-list">
                  <div><span>01</span><p><strong>Write clearly</strong>Use everyday language and lead with context.</p></div>
                  <div><span>02</span><p><strong>Keep it current</strong>Review pages when the work changes.</p></div>
                  <div><span>03</span><p><strong>Share openly</strong>Default to visible unless it truly needs privacy.</p></div>
                </div>
              </section>
            </article>
          </div>
        ) : <Analytics />}

        <button className="new-page" onClick={() => setEditorOpen(true)}><Plus size={18} /> New page</button>
      </section>

      {mobileNav && <button className="nav-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}

      {searchOpen && (
        <div className="modal-backdrop" onMouseDown={() => setSearchOpen(false)}>
          <section className="search-modal" role="dialog" aria-modal="true" aria-label="Search knowledge base" onMouseDown={(event) => event.stopPropagation()}>
            <div className="search-input"><Search size={21} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages, people, and topics..." /><kbd>ESC</kbd></div>
            <div className="result-label">{query ? `${results.length} results` : "Quick access"}</div>
            <div className="search-results">
              {results.map((page) => <button key={page.id} onClick={() => openPage(page)}><span className="result-icon">{page.icon}</span><span><strong>{page.title}</strong><small>{page.section} · Updated {page.updated}</small></span><ChevronRight size={17} /></button>)}
              {!results.length && <div className="empty-result"><Search size={26} /><strong>No pages found</strong><p>Try another keyword or create a new page.</p></div>}
            </div>
          </section>
        </div>
      )}

      {editorOpen && (
        <div className="modal-backdrop" onMouseDown={() => setEditorOpen(false)}>
          <section className="editor-modal" role="dialog" aria-modal="true" aria-label="Create new page" onMouseDown={(event) => event.stopPropagation()}>
            <header><span><FileText size={18} /> New page</span><button className="icon-button" onClick={() => setEditorOpen(false)} aria-label="Close editor"><X size={19} /></button></header>
            <div className="editor-body">
              <button className="add-icon">Add icon</button>
              <input className="title-input" aria-label="Page title" placeholder="Untitled page" onChange={() => setSaved(false)} />
              <div className="editor-toolbar"><button><strong>B</strong></button><button><em>I</em></button><button>H1</button><button>H2</button><button>• List</button><button><ChevronDown size={14} /> Text</button></div>
              <textarea aria-label="Page content" placeholder="Start writing, or press '/' for commands..." onChange={() => setSaved(false)} />
            </div>
            <footer><div><Lock size={15} /> Private draft</div><button className="publish-button" onClick={() => { setSaved(true); setEditorOpen(false); }}>Create page</button></footer>
          </section>
        </div>
      )}
    </main>
  );
}

function Analytics() {
  const bars = [42, 66, 48, 82, 61, 92, 74, 55, 88, 70, 96, 78];
  return (
    <div className="analytics-page">
      <div className="analytics-heading"><div><span className="eyebrow">Workspace overview</span><h1>Knowledge is moving.</h1><p>See what your team reads, searches for, and relies on most.</p></div><button><Clock3 size={16} /> Last 30 days <ChevronDown size={15} /></button></div>
      <div className="metric-grid">
        <div><span>Total views</span><strong>12,840</strong><small>↑ 18% from last month</small></div>
        <div><span>Active readers</span><strong>186</strong><small>↑ 8% from last month</small></div>
        <div><span>Published pages</span><strong>247</strong><small>12 added this month</small></div>
        <div><span>Search success</span><strong>92%</strong><small>↑ 3% from last month</small></div>
      </div>
      <div className="analytics-grid">
        <section className="chart-card"><div className="card-heading"><div><strong>Reading activity</strong><small>Daily page views across the workspace</small></div><Activity size={19} /></div><div className="bar-chart">{bars.map((height, index) => <div key={index}><span style={{ height: `${height}%` }} /><small>{index % 2 === 0 ? index + 1 : ""}</small></div>)}</div></section>
        <section className="popular-card"><div className="card-heading"><div><strong>Most read</strong><small>Pages people return to</small></div><BookOpen size={19} /></div>{pages.slice(0, 5).map((page, index) => <div className="popular-row" key={page.id}><span>{index + 1}</span><div><strong>{page.title}</strong><small>{page.section}</small></div><b>{page.views}</b></div>)}</section>
      </div>
    </div>
  );
}
