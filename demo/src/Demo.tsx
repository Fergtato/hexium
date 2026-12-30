import { useState, type ReactNode } from "react";
import {
  AppRail, Badge, BarChart, Button, Checkbox, COLOR_TOKENS, DateField, EmptyState, Grid, Icon, ICON_NAMES, Input, Kbd, Menu, MenuItem, MenuSeparator, MenuTitle,
  Meter, Modal, OverflowMenu, Panel, PhoneBar, Popover, RankedBars, Segmented, SettingsGroup, SettingsRow, Sidebar, Skeleton, Spinner, Stat, ThemeSettings,
  Toggle, TopBar, useDialog, usePhone, usePopover, useTheme, type IconName, type ThemePrefs,
} from "hexium";

const VIEWS: { id: string; label: string; icon: IconName }[] = [
  { id: "overview", label: "Overview", icon: "grid" },
  { id: "controls", label: "Controls", icon: "sliders" },
  { id: "media", label: "Media", icon: "disc" },
  { id: "tokens", label: "Tokens", icon: "sun" },
  { id: "themes", label: "Themes", icon: "image" },
];
const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="demo__sec"><h2 className="cx-label">{title}</h2>{children}</section>
);
const WEEK = [["Mon", 42], ["Tue", 58], ["Wed", 31], ["Thu", 76], ["Fri", 64], ["Sat", 98], ["Sun", 71]] as const;

function Overview() {
  return (
    <>
      <Grid>
        <Panel span={4} label="Listening" meta="7 days"><Stat value="7.3" unit="hr" delta="+48 min" trend="up" good /></Panel>
        <Panel span={4} label="Library"><Stat value="12,408" unit="songs" /></Panel>
        <Panel span={4} label="Storage" meta="of 2 TB"><Stat value="1.4" unit="TB" /><Meter value={70} /></Panel>
        <Panel span={8} label="Minutes a day"><BarChart label="Minutes a day" bars={WEEK.map(([label, value]) => ({ key: label, label, value, highlight: label === "Sun" }))} format={(v) => `${v} min`} formatTick={(v) => String(v)} /></Panel>
        <Panel span={4} label="Top genres"><RankedBars format={(v) => `${v} hr`} rows={[{ id: "a", label: "Electronic", value: 41 }, { id: "b", label: "Jazz", value: 28 }, { id: "c", label: "Ambient", value: 19 }, { id: "d", label: "Folk", value: 8 }]} /></Panel>
      </Grid>
      <Grid>
        <Panel span={6} label="Loading"><div className="demo__skel"><Skeleton width="60%" /><Skeleton /><Skeleton width="80%" /></div></Panel>
        <Panel span={6} label="Empty"><EmptyState compact icon="list" title="No playlists yet" actions={<Button icon="plus">New playlist</Button>}>Make one to group songs you like.</EmptyState></Panel>
      </Grid>
    </>
  );
}

function Controls() {
  const dialog = useDialog();
  const menu = usePopover();
  const pop = usePopover();
  const [modal, setModal] = useState(false);
  const [date, setDate] = useState<string>("2026-12-22");
  return (
    <>
      <Section title="Buttons"><div className="demo__row">
        <Button variant="primary" icon="plus">Primary</Button><Button>Secondary</Button><Button variant="ghost">Ghost</Button><Button variant="outline">Outline</Button><Button variant="danger" icon="trash">Delete</Button><Button disabled>Disabled</Button><Button size="sm">Small</Button><Button bracket>Bracket</Button>
      </div></Section>
      <Section title="Choices"><div className="demo__row">
        <Segmented options={["Day", "Week", "Month"]} defaultValue="Week" /><Segmented aria-label="Filter" fold="always" options={["All", "Complete", "Part way", "Nothing yet"]} /><Toggle defaultChecked label="Toggle" /><Checkbox defaultChecked label="Checkbox" />
      </div></Section>
      <Section title="Fields"><div className="demo__fields">
        <Input label="Name" placeholder="Playlist name" /><Input label="Search" icon="search" kbd="/" placeholder="Songs, albums" /><Input label="Address" invalid defaultValue="htp://" hint="Start with http:// or https://" /><DateField label="Date" value={date} onChange={(v) => setDate(v ?? "")} />
      </div></Section>
      <Section title="Status"><div className="demo__row">
        <Badge>Neutral</Badge><Badge tone="accent" dot>Playing</Badge><Badge tone="positive">Synced</Badge><Badge tone="negative">Offline</Badge><Badge tone="info">Beta</Badge><Kbd>⌘K</Kbd><Spinner />
      </div></Section>
      <Section title="Layers"><div className="demo__row">
        <Button {...menu.trigger} iconRight="chevron-down">Menu</Button>
        <Menu open={menu.open} onClose={menu.close} anchor={menu.ref}><MenuTitle>Song</MenuTitle><MenuItem icon="queue">Play next</MenuItem><MenuItem icon="heart" checked>Liked</MenuItem><MenuSeparator /><MenuItem icon="trash" danger>Delete</MenuItem></Menu>
        <Button {...pop.trigger}>Popover</Button>
        <Popover open={pop.open} onClose={pop.close} anchor={pop.ref}><div style={{ padding: "var(--space-4)" }}><Toggle defaultChecked label="Show artwork" /></div></Popover>
        <Button onClick={() => setModal(true)}>Modal</Button>
        <Button onClick={() => void dialog.confirm("Delete this playlist? The songs stay in your library.", { confirmLabel: "Delete playlist", danger: true })}>Question</Button>
        <OverflowMenu items={[{ label: "Rename", icon: "pencil", onSelect: () => {} }, { label: "Delete", icon: "trash", danger: true, onSelect: () => {} }]} />
      </div></Section>
      <Modal open={modal} onClose={() => setModal(false)} title="New playlist" footer={<><Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button><Button variant="primary" onClick={() => setModal(false)}>Create playlist</Button></>}><Input label="Name" autoFocus /></Modal>
      <SettingsGroup title="Settings">
        <SettingsRow name="Streaming quality" hint="A number converts to that many kbps, which saves mobile data."><Segmented size="sm" options={["Original", "320", "192"]} /></SettingsRow>
        <SettingsRow name="Keep playing" hint="When your music ends, carry on with similar songs."><Toggle defaultChecked /></SettingsRow>
      </SettingsGroup>
    </>
  );
}

function Media() {
  const cover = (round: boolean, icon: IconName) => <span className={`mu-cover${round ? " is-round" : ""}`}><span className="mu-cover__ph"><Icon name={icon} size={28} /></span></span>;
  return (
    <div className="mu-root">
      <section className="mu-row"><header className="mu-row__head"><h2 className="cx-label">Albums</h2><button type="button" className="mu-link">See all</button></header>
        <div className="mu-grid">{["Night Drive", "Paper Boats", "Low Tide", "Signal"].map((t) => <button key={t} type="button" className="mu-card">{cover(false, "disc")}<span className="mu-card__title">{t}</span><span className="mu-sub">Album</span></button>)}</div></section>
      <section className="mu-row"><header className="mu-row__head"><h2 className="cx-label">Artists</h2></header>
        <div className="mu-grid mu-grid--round">{["Ada Lowe", "The Harbour", "Kito", "Marlow"].map((t) => <button key={t} type="button" className="mu-card mu-card--artist">{cover(true, "user")}<span className="mu-card__title">{t}</span></button>)}</div></section>
      <div className="mu-chips">{["All", "Electronic", "Jazz", "Folk"].map((t, i) => <button key={t} type="button" className="mu-chip" aria-pressed={i === 0}>{t}</button>)}</div>
    </div>
  );
}

function Tokens() {
  return (
    <>
      <Section title="Colour"><div className="demo__colours">{COLOR_TOKENS.map((t) => <span key={t} className="demo__colour"><i style={{ background: `var(--${t})` }} />{t}</span>)}</div></Section>
      <Section title="Type"><div className="demo__type">
        <p style={{ font: "var(--text-page-title)" }}>Page title</p><p style={{ font: "var(--text-heading)" }}>Heading</p><p style={{ font: "var(--text-body)" }}>Body text, for everything people read.</p><p style={{ font: "var(--text-body-sm)" }}>Small body text, for dense rows.</p><p className="cx-label">Label</p><p style={{ font: "var(--text-data)" }}>22 Dec 2026, 14:05</p><p style={{ font: "var(--text-metric)" }}>1,284</p>
      </div></Section>
      <Section title={`Icons (${ICON_NAMES.length})`}><div className="demo__icons">{ICON_NAMES.map((n) => <span key={n}><Icon name={n} size={20} />{n}</span>)}</div></Section>
    </>
  );
}

export function Demo() {
  const phone = usePhone();
  const [view, setView] = useState(() => VIEWS.find((v) => v.id === location.hash.slice(1))?.id ?? "overview");
  const [prefs, setPrefs] = useState<ThemePrefs>(() => ({ themeId: new URLSearchParams(location.search).get("theme") ?? "dark" }));
  useTheme(prefs, "hexium-demo.theme");
  const open = (id: string) => { setView(id); history.replaceState(null, "", `#${id}`); document.querySelector(".cx-canvas")?.scrollTo(0, 0); };
  const now = VIEWS.find((v) => v.id === view)!;
  return (
    <div className="cx-shell">
      {!phone && <AppRail apps={[{ id: "demo", label: "Hexium", icon: "grid" }, { id: "settings", label: "Themes", icon: "sliders", bottom: true }]} active={view === "themes" ? "settings" : "demo"} onSelect={(id) => open(id === "settings" ? "themes" : "overview")} />}
      {!phone && <Sidebar title="Hexium" active={view} onSelect={open} sections={[{ items: VIEWS }]} />}
      <main className="cx-main">
        <TopBar crumbs={["Hexium", now.label]} />
        <div className="cx-canvas"><div className="demo">
          <header className="cx-page-head"><h1>{now.label}</h1></header>
          {view === "overview" && <Overview />}{view === "controls" && <Controls />}{view === "media" && <Media />}{view === "tokens" && <Tokens />}
          {view === "themes" && <ThemeSettings title="Themes" prefs={prefs} onChange={setPrefs} />}
        </div></div>
      </main>
      {phone && <PhoneBar items={VIEWS} active={view} onSelect={open} />}
    </div>
  );
}
