// Shared primitives used across screens: book covers, tags, tab bars, etc.

// ─────────────── Book cover (placeholder) ───────────────
function BookCover({ book, w = 72, h = 96, dir = 'A', radius }) {
  const [c1, c2] = COVER_COLORS[(book.id - 1) % COVER_COLORS.length];
  const r = radius ?? (dir === 'A' ? 4 : 2);
  const title = book.title || '';
  // big glyph — first Chinese char
  const glyph = title[0] || '';
  const font = dir === 'A' ? MJ.A.fontSerif : MJ.B.fontSerif;
  // If w is a non-numeric string (e.g. '100%'), derive math off h instead.
  const wNum = typeof w === 'number' ? w : h * 0.75;
  return (
    <div style={{
      width: w, height: h, borderRadius: r, flexShrink: 0,
      position: 'relative', overflow: 'hidden',
      background: `linear-gradient(155deg, ${c1} 0%, ${c2} 100%)`,
      boxShadow: '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.08)',
    }}>
      {/* subtle diagonal stripes */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 8px)`,
      }} />
      {/* spine highlight */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: 0, width: Math.max(2, wNum * 0.04),
        background: 'linear-gradient(90deg, rgba(0,0,0,0.28), rgba(0,0,0,0))',
      }} />
      {/* glyph */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'rgba(255,255,255,0.92)',
        fontFamily: font, fontWeight: 600,
        fontSize: Math.min(wNum, h) * 0.46, lineHeight: 1,
        letterSpacing: 0,
        textShadow: '0 1px 2px rgba(0,0,0,0.25)',
      }}>{glyph}</div>
      {/* mini title at bottom */}
      <div style={{
        position: 'absolute', bottom: 4, left: 4, right: 4,
        fontSize: Math.max(7, wNum * 0.09), color: 'rgba(255,255,255,0.78)',
        fontFamily: font, letterSpacing: 0.3,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>{title}</div>
    </div>
  );
}

// ─────────────── Tag pill ───────────────
function Tag({ children, dir = 'A', strong = false, style = {} }) {
  const t = MJ[dir];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 7px', borderRadius: dir === 'A' ? 3 : 2,
      background: strong ? t.accent : t.tagBg,
      color: strong ? '#fff' : t.tagText,
      fontSize: 11, lineHeight: 1.4, letterSpacing: 0.2,
      fontFamily: t.fontSans, whiteSpace: 'nowrap',
      ...style,
    }}>{children}</span>
  );
}

// ─────────────── Direction A bottom Tab bar (iOS/Android共用) ───────────────
function TabBarA({ active = 'bookstore', dark = false, platform = 'ios' }) {
  const t = MJ.A;
  const items = [
    { id: 'bookstore', label: '书城', icon: 'book' },
    { id: 'category', label: '分类', icon: 'grid' },
    { id: 'shelf', label: '书架', icon: 'shelf' },
    { id: 'me', label: '我的', icon: 'me' },
  ];
  const bg = dark ? 'rgba(20,18,16,0.92)' : 'rgba(255,255,255,0.92)';
  const border = dark ? 'rgba(255,255,255,0.08)' : t.line;
  const txt = dark ? 'rgba(255,255,255,0.45)' : t.textSec;
  const accent = t.accent;
  return (
    <div style={{
      display: 'flex', height: platform === 'ios' ? 49 : 56,
      borderTop: `1px solid ${border}`, background: bg,
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      paddingBottom: 0,
    }}>
      {items.map(it => (
        <div key={it.id} style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 2,
          color: active === it.id ? accent : txt,
        }}>
          <TabIcon name={it.icon} active={active === it.id} color={active === it.id ? accent : txt} />
          <span style={{ fontSize: 10, fontFamily: t.fontSans, fontWeight: active === it.id ? 500 : 400 }}>{it.label}</span>
        </div>
      ))}
    </div>
  );
}

function TabIcon({ name, active, color }) {
  const s = { width: 22, height: 22, fill: 'none', stroke: color, strokeWidth: active ? 1.8 : 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (name === 'book') return (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M4 4h7v16H4z M13 4h7v16h-7z M4 8h7 M13 8h7" fill={active ? color : 'none'} fillOpacity={active ? 0.08 : 0}/>
    </svg>
  );
  if (name === 'grid') return (
    <svg viewBox="0 0 24 24" {...s}>
      <rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/>
      <rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>
    </svg>
  );
  if (name === 'shelf') return (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M5 4v16 M9 4v16 M13 4v16 M17 4v14l2 2"/>
      <path d="M5 10h12 M5 16h12"/>
    </svg>
  );
  if (name === 'me') return (
    <svg viewBox="0 0 24 24" {...s}>
      <circle cx="12" cy="8" r="3.5"/>
      <path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5"/>
    </svg>
  );
  return null;
}

// ─────────────── Direction B — side drawer trigger + top bar ───────────────
function TopBarB({ title, dark = false, showDrawer = true, right }) {
  const t = MJ.B;
  const txt = dark ? '#f5f0e6' : t.text;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '8px 18px 12px', position: 'relative', zIndex: 5,
    }}>
      {showDrawer && (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={txt} strokeWidth="1.3" strokeLinecap="round">
          <path d="M3 6h16 M3 11h12 M3 16h16"/>
        </svg>
      )}
      <div style={{
        flex: 1, fontFamily: t.fontSerif, fontSize: 22, fontWeight: 500,
        color: txt, letterSpacing: 1.5,
      }}>{title}</div>
      {right}
    </div>
  );
}

// ─────────────── Vertical section rule (sung-style) ───────────────
function SectionHeader({ label, sub, dir = 'A', action }) {
  const t = MJ[dir];
  if (dir === 'A') {
    return (
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '20px 16px 10px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <div style={{ fontFamily: t.fontSerif, fontSize: 18, fontWeight: 600, color: t.text, letterSpacing: 1 }}>{label}</div>
          {sub && <div style={{ fontSize: 12, color: t.textTer, fontFamily: t.fontSans }}>{sub}</div>}
        </div>
        {action && <div style={{ fontSize: 12, color: t.textSec }}>{action} ›</div>}
      </div>
    );
  }
  // B — 国风:短红竖条 + 宋体
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '22px 18px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 3, height: 16, background: t.accent, borderRadius: 1 }} />
        <div style={{ fontFamily: t.fontSerif, fontSize: 19, fontWeight: 500, color: t.text, letterSpacing: 2 }}>{label}</div>
        {sub && <div style={{ fontSize: 12, color: t.textTer, letterSpacing: 1, fontFamily: t.fontSerif }}>· {sub}</div>}
      </div>
      {action && (
        <div style={{ fontSize: 12, color: t.textSec, letterSpacing: 1, fontFamily: t.fontSerif }}>
          {action} →
        </div>
      )}
    </div>
  );
}

Object.assign(window, { BookCover, Tag, TabBarA, TopBarB, SectionHeader });
