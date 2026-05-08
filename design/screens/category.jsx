// Category / ranking screens

function CategoryA({ dark = false }) {
  const t = MJ.A;
  const bg = dark ? '#0e0c0a' : '#fff';
  const text = dark ? '#f4ece0' : t.text;
  const textSec = dark ? 'rgba(255,255,255,0.55)' : t.textSec;
  const surfaceAlt = dark ? 'rgba(255,255,255,0.04)' : t.surfaceAlt;
  const line = dark ? 'rgba(255,255,255,0.08)' : t.line;

  const leftCats = [
    { k: '玄幻', sub: '129 万本', active: true },
    { k: '都市', sub: '96 万本' },
    { k: '科幻', sub: '23 万本' },
    { k: '仙侠', sub: '48 万本' },
    { k: '历史', sub: '18 万本' },
    { k: '奇幻', sub: '30 万本' },
    { k: '悬疑', sub: '14 万本' },
    { k: '军事', sub: '9 万本' },
    { k: '体育', sub: '4 万本' },
  ];
  const subCats = ['东方玄幻','异世大陆','王朝争霸','高武世界','转世重生','穿越奇缘','神话修真','远古神话'];

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 16px 12px', gap: 10 }}>
        <div style={{ fontFamily: t.fontSerif, fontSize: 22, fontWeight: 600, color: text }}>分类</div>
        <div style={{ flex: 1 }} />
        <div style={{ padding: '4px 10px', fontSize: 12, color: textSec,
          border: `1px solid ${line}`, borderRadius: 3, fontFamily: t.fontSans }}>榜单</div>
      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* left rail */}
        <div style={{ width: 96, overflowY: 'auto', background: surfaceAlt, borderRight: `1px solid ${line}` }}>
          {leftCats.map((c, i) => (
            <div key={i} style={{
              padding: '16px 12px', borderLeft: c.active ? `2px solid ${t.accent}` : '2px solid transparent',
              background: c.active ? bg : 'transparent',
            }}>
              <div style={{ fontFamily: t.fontSerif, fontSize: 15, fontWeight: c.active ? 600 : 400,
                color: c.active ? t.accent : text }}>{c.k}</div>
              <div style={{ fontSize: 10, color: textSec, marginTop: 2, fontFamily: t.fontSans }}>{c.sub}</div>
            </div>
          ))}
        </div>

        {/* right content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px' }}>
          {/* sub category chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {subCats.map((s, i) => (
              <div key={i} style={{
                padding: '5px 10px', borderRadius: 3,
                background: i === 0 ? t.accentSoft : surfaceAlt,
                color: i === 0 ? t.accent : text,
                fontSize: 12, fontFamily: t.fontSans,
              }}>{s}</div>
            ))}
          </div>

          {/* sort row */}
          <div style={{ display: 'flex', gap: 14, marginTop: 18, fontSize: 12, fontFamily: t.fontSans }}>
            <span style={{ color: t.accent, fontWeight: 600 }}>热门</span>
            <span style={{ color: textSec }}>最新</span>
            <span style={{ color: textSec }}>完结</span>
            <div style={{ flex: 1 }} />
            <span style={{ color: textSec, display: 'flex', alignItems: 'center', gap: 2 }}>
              筛选
              <svg width="10" height="10" viewBox="0 0 10 10" stroke={textSec} strokeWidth="1.3" fill="none"><path d="M1 3h8M2 5h6M3 7h4"/></svg>
            </span>
          </div>

          {/* book list */}
          <div style={{ marginTop: 12 }}>
            {BOOKS.slice(0,6).map((b,i) => (
              <div key={b.id} style={{ display: 'flex', gap: 10, padding: '10px 0',
                borderBottom: i < 5 ? `1px solid ${line}` : 'none' }}>
                <BookCover book={b} w={52} h={70} dir="A" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: t.fontSerif, fontSize: 14, fontWeight: 600, color: text,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.title}</div>
                  <div style={{ fontSize: 11, color: textSec, marginTop: 3, fontFamily: t.fontSans,
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.4 }}>
                    {b.desc || '本世纪最令人期待的玄幻作品,讲述一段荡气回肠的成长史诗。'}
                  </div>
                  <div style={{ display: 'flex', gap: 4, marginTop: 6, alignItems: 'center' }}>
                    <span style={{ fontSize: 10, color: textSec, fontFamily: t.fontSans }}>{b.author}</span>
                    <span style={{ fontSize: 10, color: textSec }}>·</span>
                    <span style={{ fontSize: 10, color: textSec, fontFamily: t.fontSans }}>{b.words}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <TabBarA active="category" dark={dark} />
    </div>
  );
}

function CategoryB({ dark = false }) {
  const t = MJ.B;
  const bg = dark ? '#15110a' : t.bg;
  const text = dark ? '#f5ecd6' : t.text;
  const textSec = dark ? 'rgba(245,236,214,0.55)' : t.textSec;
  const line = dark ? 'rgba(245,236,214,0.14)' : t.line;

  const groups = [
    { k: '玄 幻', items: ['东方玄幻','异世大陆','高武世界','神话修真','王朝争霸'] },
    { k: '都 市', items: ['都市生活','都市异能','乡土人情','青春校园'] },
    { k: '科 幻', items: ['星际文明','时空穿梭','机甲未来','末世危机'] },
    { k: '仙 侠', items: ['修真文明','幻想修仙','现代修真','古典仙侠'] },
  ];
  const tops = [
    { k: '热 度 榜', sub: '男频 · 全站' },
    { k: '新 书 榜', sub: '最近 7 日' },
    { k: '完 本 榜', sub: '优质完结' },
    { k: '潜 力 榜', sub: '编辑推荐' },
  ];

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      <TopBarB title="分  类" dark={dark} />

      <div style={{ flex: 1, overflow: 'auto', padding: '0 18px 24px' }}>
        {/* top badges — 4 rankings */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {tops.map((x, i) => (
            <div key={i} style={{
              height: 72, border: `1px solid ${line}`, borderRadius: 2, padding: '12px 14px',
              background: dark ? 'rgba(245,236,214,0.03)' : t.surface, position: 'relative',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div style={{ fontFamily: t.fontSerif, fontSize: 17, color: text, letterSpacing: 3, fontWeight: 500 }}>{x.k}</div>
              <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, letterSpacing: 1 }}>{x.sub}</div>
              <div style={{ position: 'absolute', top: 10, right: 10, width: 18, height: 18,
                border: `1px solid ${t.accent}`, borderRadius: 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: t.fontSerif, fontSize: 10, color: t.accent }}>{['热','新','完','荐'][i]}</div>
            </div>
          ))}
        </div>

        {/* grouped taxonomy */}
        {groups.map((g, gi) => (
          <div key={gi} style={{ marginTop: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 3, height: 14, background: t.accent }} />
              <div style={{ fontFamily: t.fontSerif, fontSize: 17, color: text, letterSpacing: 4, fontWeight: 500 }}>{g.k}</div>
              <div style={{ flex: 1, height: 1, background: line }} />
              <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, letterSpacing: 1 }}>{g.items.length} 类</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
              {g.items.map((it, i) => (
                <div key={i} style={{
                  height: 38, border: `1px solid ${line}`, borderRadius: 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0 12px',
                  fontFamily: t.fontSerif, fontSize: 13, color: text, letterSpacing: 2,
                }}>
                  <span>{it}</span>
                  <span style={{ color: textSec, fontSize: 10 }}>→</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { CategoryA, CategoryB });
