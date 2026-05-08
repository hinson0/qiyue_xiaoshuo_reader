// Placeholder - search already defined in bookshelf.jsx to save file count
// Also define a Direction-B search variant here.

function SearchB({ dark = false }) {
  const t = MJ.B;
  const bg = dark ? '#15110a' : t.bg;
  const text = dark ? '#f5ecd6' : t.text;
  const textSec = dark ? 'rgba(245,236,214,0.55)' : t.textSec;
  const line = dark ? 'rgba(245,236,214,0.14)' : t.line;
  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '14px 18px', gap: 12 }}>
        <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke={text} strokeWidth="1.3" strokeLinecap="round"><path d="M13 4L6 11l7 7"/></svg>
        <div style={{ flex: 1, height: 40, border: `1px solid ${line}`, borderRadius: 1,
          background: dark ? 'rgba(245,236,214,0.03)' : t.surface,
          display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10 }}>
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke={textSec} strokeWidth="1.3"><circle cx="8" cy="8" r="5"/><path d="M12 12l4 4"/></svg>
          <span style={{ fontFamily: t.fontSerif, fontSize: 14, color: text, letterSpacing: 2 }}>辰  东</span>
          <div style={{ width: 1, height: 12, background: t.accent, marginLeft: 2 }} />
        </div>
        <div style={{ fontFamily: t.fontSerif, fontSize: 13, color: t.accent, letterSpacing: 2 }}>搜 寻</div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* 风云榜 — top searches as a list */}
        <div style={{ padding: '6px 18px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ width: 3, height: 14, background: t.accent }} />
            <div style={{ fontFamily: t.fontSerif, fontSize: 16, color: text, letterSpacing: 4, fontWeight: 500 }}>风 云 榜</div>
            <div style={{ flex: 1, height: 1, background: line }} />
            <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, letterSpacing: 1 }}>实 时</div>
          </div>
          {BOOKS.slice(0,5).map((b, i) => (
            <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 14,
              padding: '12px 0', borderBottom: `1px solid ${line}` }}>
              <div style={{ width: 26, textAlign: 'center', fontFamily: t.fontSerif, fontSize: 20,
                color: i < 3 ? t.accent : textSec, fontWeight: 600 }}>
                {['一','二','三','四','五'][i]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: t.fontSerif, fontSize: 14, color: text, letterSpacing: 2 }}>{b.title}</div>
                <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, marginTop: 4, letterSpacing: 1 }}>
                  {b.author} · {b.tag}
                </div>
              </div>
              {i < 3 && <div style={{ padding: '2px 8px', border: `1px solid ${t.accent}`,
                fontFamily: t.fontSerif, fontSize: 10, color: t.accent, letterSpacing: 1 }}>热</div>}
            </div>
          ))}
        </div>

        {/* 近搜 */}
        <div style={{ padding: '22px 18px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ width: 3, height: 14, background: t.accent }} />
            <div style={{ fontFamily: t.fontSerif, fontSize: 16, color: text, letterSpacing: 4, fontWeight: 500 }}>近 搜</div>
            <div style={{ flex: 1, height: 1, background: line }} />
            <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, letterSpacing: 1 }}>清 空</div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['玄 幻','辰 东','完 美 世 界','重 生','修 仙','仙 侠'].map((s, i) => (
              <div key={i} style={{ padding: '6px 14px', border: `1px solid ${line}`,
                background: dark ? 'transparent' : t.surface,
                fontFamily: t.fontSerif, fontSize: 12, color: text, letterSpacing: 1, borderRadius: 1 }}>{s}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SearchB });
