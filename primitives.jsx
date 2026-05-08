// 共享 UI 原语:书籍封面、图标、按钮
// 全部组件挂到 window 末尾

// ─── 图标 (24px stroke) ─────────────────────────────────────
const Icon = ({ name, size = 22, color = 'currentColor', stroke = 1.8 }) => {
  const paths = {
    search: 'M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm9 16l-4.35-4.35',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9c0-3.87 3.13-7 7-7s7 3.13 7 7',
    bell: 'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M9 21a3 3 0 0 0 6 0',
    home: 'M3 11l9-8 9 8M5 9.5V21h14V9.5',
    bookshelf: 'M4 4h4v16H4zM10 4h4v16h-4zM16 6l4-1 3 14-4 1z',
    discover: 'M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3',
    me: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9c0-3.87 3.13-7 7-7s7 3.13 7 7',
    arrow_right: 'M9 6l6 6-6 6',
    arrow_left: 'M15 6l-6 6 6 6',
    close: 'M6 6l12 12M18 6L6 18',
    back: 'M15 6l-6 6 6 6',
    more: 'M5 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0zm5.5 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0zm5.5 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z',
    bookmark: 'M6 4h12v18l-6-4-6 4z',
    bookmark_fill: 'M6 4h12v18l-6-4-6 4z',
    history: 'M12 8v5l3 2M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5',
    flame: 'M12 22c4 0 7-3 7-7 0-3-2-5-3-7 0 2-2 3-3 3 1-3-1-7-4-9 1 4-3 5-3 11 0 5 2 9 6 9z',
    flame_fill: 'M12 22c4 0 7-3 7-7 0-3-2-5-3-7 0 2-2 3-3 3 1-3-1-7-4-9 1 4-3 5-3 11 0 5 2 9 6 9z',
    list: 'M3 6h18M3 12h18M3 18h18',
    settings: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm8 3l1.5-1.5L19 7l-2 1-2.5-1L14 4h-4l-.5 3L7 8 5 7l-2.5 3.5L4 12l-1.5 1.5L5 17l2-1 2.5 1L10 20h4l.5-3 2.5-1 2 1 2.5-3.5L20 12z',
    sun: 'M12 4v2M12 18v2M4 12h2M18 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    moon: 'M20 14a8 8 0 1 1-8-12 6 6 0 0 0 8 12z',
    eye: 'M12 5C7 5 3 9 1 12c2 3 6 7 11 7s9-4 11-7c-2-3-6-7-11-7zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6z',
    text_a: 'M5 21l5-15h2l5 15M7.5 15h7',
    text_aa: 'M2 21l4-12h2l4 12M3.5 16h5M14 14a3 3 0 1 1 6 0v7M14 18h6',
    plus: 'M12 5v14M5 12h14',
    star: 'M12 3l2.7 6.3 6.8.6-5.1 4.5 1.5 6.6L12 17.7 6.1 21l1.5-6.6L2.5 9.9l6.8-.6L12 3z',
    star_fill: 'M12 3l2.7 6.3 6.8.6-5.1 4.5 1.5 6.6L12 17.7 6.1 21l1.5-6.6L2.5 9.9l6.8-.6L12 3z',
    download: 'M12 4v12m0 0l-4-4m4 4l4-4M4 20h16',
    share: 'M16 6l-4-4-4 4M12 2v14M4 14v6h16v-6',
    check: 'M5 12l5 5L20 7',
    chevron_right: 'M9 6l6 6-6 6',
    chevron_down: 'M6 9l6 6 6-6',
  };
  const filled = name === 'star_fill' || name === 'flame_fill' || name === 'bookmark_fill';
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name] || ''} />
    </svg>
  );
};

// ─── 书籍封面 ──────────────────────────────────────────────
// 极简风:纯色块 + 大字标题 + 底部作者条
const BookCover = ({ book, w = 96, h = 132, radius = 6, style = {}, firstCharOnly = null }) => {
  const { hue = 200, dark = true, label } = book.cover || {};
  const isFluid = typeof w === 'string';
  // Use a numeric proxy for layout math when w is fluid (e.g. '100%')
  const wNum = isFluid ? 100 : w;
  // 首字阈值:< 130 默认只显示一个字(可由 prop 覆盖)
  const useFirstChar = firstCharOnly !== null ? firstCharOnly : wNum < 130;
  const bg = dark
    ? `oklch(0.32 0.08 ${hue})`
    : `oklch(0.86 0.05 ${hue})`;
  const accent = dark
    ? `oklch(0.55 0.14 ${hue})`
    : `oklch(0.45 0.12 ${hue})`;
  const titleColor = dark ? '#fff' : 'oklch(0.25 0.04 ' + hue + ')';
  const fontSize = wNum < 70 ? 14 : wNum < 100 ? 18 : 22;
  return (
    <div style={{
      width: w, height: h, borderRadius: radius,
      background: bg, position: 'relative', overflow: 'hidden',
      boxShadow: '0 1px 2px rgba(0,0,0,0.06), 0 4px 14px rgba(0,0,0,0.08)',
      flexShrink: 0,
      ...style,
    }}>
      {/* 顶部装饰条 */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 4,
        background: accent, opacity: 0.7,
      }} />
      {/* 装饰几何 */}
      <div style={{
        position: 'absolute', top: '18%', right: '-15%',
        width: wNum * 0.5, height: wNum * 0.5, borderRadius: '50%',
        border: `1.5px solid ${accent}`, opacity: 0.5,
      }} />
      <div style={{
        position: 'absolute', top: '30%', right: '-5%',
        width: wNum * 0.3, height: wNum * 0.3, borderRadius: '50%',
        background: accent, opacity: 0.18,
      }} />
      {/* 书名 — 小封面只显示首字 */}
      <div style={{
        position: 'absolute',
        top: useFirstChar ? 0 : '38%',
        left: useFirstChar ? 0 : '12%',
        right: useFirstChar ? 0 : '12%',
        bottom: useFirstChar ? 0 : 'auto',
        fontFamily: '"Songti SC", "Source Han Serif", "STSong", serif',
        fontWeight: 700,
        fontSize: useFirstChar ? Math.round(wNum * 0.5) : (wNum < 100 ? 18 : 22),
        lineHeight: 1.15,
        color: titleColor, letterSpacing: 1,
        display: useFirstChar ? 'flex' : 'block',
        alignItems: 'center', justifyContent: 'center',
        textAlign: useFirstChar ? 'center' : 'left',
      }}>
        {useFirstChar ? book.title.charAt(0) : book.title}
      </div>
      {/* 作者条 — 小封面省略 */}
      {!useFirstChar && (
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '6px 10px',
          background: dark ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.4)',
          fontSize: 10, color: titleColor, opacity: 0.85,
          fontFamily: '"PingFang SC", system-ui',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span>{book.author}</span>
        </div>
      )}
    </div>
  );
};

// ─── 主色按钮 ──────────────────────────────────────────────
const PrimaryBtn = ({ children, accent, onClick, full = false, size = 'md', style = {} }) => {
  const padY = size === 'lg' ? 14 : size === 'sm' ? 7 : 11;
  const fs = size === 'lg' ? 16 : size === 'sm' ? 13 : 15;
  return (
    <button onClick={onClick} style={{
      padding: `${padY}px 20px`, borderRadius: 999,
      border: 'none', background: accent || '#FF5722',
      color: '#fff', fontSize: fs, fontWeight: 600,
      width: full ? '100%' : undefined,
      cursor: 'pointer', fontFamily: '"PingFang SC", system-ui',
      letterSpacing: 0.5,
      ...style,
    }}>{children}</button>
  );
};

const GhostBtn = ({ children, onClick, accent, full = false, size = 'md', style = {} }) => {
  const padY = size === 'lg' ? 13 : size === 'sm' ? 6 : 10;
  const fs = size === 'lg' ? 16 : size === 'sm' ? 13 : 15;
  return (
    <button onClick={onClick} style={{
      padding: `${padY}px 20px`, borderRadius: 999,
      border: `1.5px solid ${accent || '#FF5722'}`,
      background: 'transparent', color: accent || '#FF5722',
      fontSize: fs, fontWeight: 600, width: full ? '100%' : undefined,
      cursor: 'pointer', fontFamily: '"PingFang SC", system-ui',
      ...style,
    }}>{children}</button>
  );
};

// ─── 评分 stars ────────────────────────────────────────────
const Stars = ({ score, size = 12, color = '#FFA940' }) => {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <Icon name="star_fill" size={size} color={color} />
      <span style={{ fontSize: size + 1, fontWeight: 700, color: 'oklch(0.4 0.05 40)', fontFamily: '"PingFang SC"' }}>{score.toFixed(1)}</span>
    </span>
  );
};

// ─── 标签 chip ────────────────────────────────────────────
const Chip = ({ children, accent, active = false, size = 'sm', onClick }) => {
  const fs = size === 'sm' ? 11 : 13;
  const py = size === 'sm' ? 3 : 6;
  const px = size === 'sm' ? 8 : 12;
  return (
    <span onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: `${py}px ${px}px`, borderRadius: 999,
      fontSize: fs, fontFamily: '"PingFang SC", system-ui',
      background: active ? (accent || '#FF5722') : 'oklch(0.96 0.005 40)',
      color: active ? '#fff' : 'oklch(0.45 0.02 40)',
      cursor: onClick ? 'pointer' : 'default',
      border: active ? 'none' : '1px solid oklch(0.92 0.005 40)',
      fontWeight: active ? 600 : 400,
    }}>{children}</span>
  );
};

// ─── 头像 ──────────────────────────────────────────────
const Avatar = ({ size = 32, name = '林', accent }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: accent || '#FF5722',
    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: size * 0.45, fontWeight: 600,
    fontFamily: '"PingFang SC", system-ui',
    flexShrink: 0,
    boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
  }}>{name}</div>
);

// ─── 进度条 ──────────────────────────────────────────────
const ProgressBar = ({ pct, accent, height = 3, bg = 'oklch(0.94 0.005 40)' }) => (
  <div style={{
    width: '100%', height, borderRadius: 999, background: bg, overflow: 'hidden',
  }}>
    <div style={{
      width: `${Math.round(pct * 100)}%`, height: '100%',
      background: accent || '#FF5722', borderRadius: 999,
    }} />
  </div>
);

// ─── 底部 Tab Bar ─────────────────────────────────────────
const TabBar = ({ active = 'home', accent, dark = false, items }) => {
  const _items = items || [
    { id: 'home', icon: 'home', label: '首页' },
    { id: 'bookshelf', icon: 'bookshelf', label: '书架' },
    { id: 'discover', icon: 'discover', label: '发现' },
    { id: 'me', icon: 'me', label: '我的' },
  ];
  return (
    <div style={{
      display: 'flex', borderTop: '1px solid oklch(0.94 0.005 40)',
      background: dark ? '#1a1a1a' : '#fff',
      padding: '6px 0 4px',
    }}>
      {_items.map(it => (
        <div key={it.id} style={{
          flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: 2, padding: '6px 0',
          color: active === it.id ? accent : 'oklch(0.6 0.01 40)',
        }}>
          <Icon name={it.icon} size={22} stroke={active === it.id ? 2.2 : 1.7} />
          <span style={{
            fontSize: 10, fontFamily: '"PingFang SC", system-ui',
            fontWeight: active === it.id ? 600 : 400,
          }}>{it.label}</span>
        </div>
      ))}
    </div>
  );
};

Object.assign(window, {
  Icon, BookCover, PrimaryBtn, GhostBtn, Stars, Chip, Avatar, ProgressBar, TabBar,
});
