// Bookshelf / "我的" and search screens

function BookshelfA({ dark = false }) {
  const t = MJ.A;
  const bg = dark ? '#0e0c0a' : '#fff';
  const text = dark ? '#f4ece0' : t.text;
  const textSec = dark ? 'rgba(255,255,255,0.55)' : t.textSec;
  const surfaceAlt = dark ? 'rgba(255,255,255,0.04)' : t.surfaceAlt;
  const line = dark ? 'rgba(255,255,255,0.08)' : t.line;

  const shelf = BOOKS.slice(0, 6);

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 16px 12px', gap: 10 }}>
        <div style={{ fontFamily: t.fontSerif, fontSize: 22, fontWeight: 600, color: text }}>书架</div>
        <div style={{ flex: 1 }} />
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={text} strokeWidth="1.4"><rect x="2" y="2" width="14" height="14" rx="1"/><path d="M2 8h14 M8 2v14"/></svg>
        <div style={{ width: 14 }} />
        <div style={{ fontSize: 13, color: textSec, fontFamily: t.fontSans }}>管理</div>
      </div>

      {/* continue reading — large card */}
      <div style={{ margin: '0 16px 20px', padding: 16, borderRadius: 6, border: `1px solid ${line}`,
        display: 'flex', gap: 14, background: surfaceAlt }}>
        <BookCover book={BOOKS[1]} w={64} h={88} dir="A" />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 11, color: textSec, fontFamily: t.fontSans, letterSpacing: 1 }}>上次阅读 · 2 小时前</div>
          <div style={{ fontFamily: t.fontSerif, fontSize: 16, color: text, fontWeight: 600, marginTop: 4 }}>诡秘之主</div>
          <div style={{ fontSize: 12, color: textSec, fontFamily: t.fontSans, marginTop: 4 }}>第 3 章 · 未经排演的表演</div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1, height: 2, background: line, borderRadius: 1 }}>
              <div style={{ width: '23%', height: 2, background: t.accent, borderRadius: 1 }} />
            </div>
            <div style={{ fontSize: 11, color: t.accent, fontFamily: t.fontSans }}>继续 ›</div>
          </div>
        </div>
      </div>

      {/* tabs */}
      <div style={{ display: 'flex', gap: 22, padding: '0 16px 14px', fontFamily: t.fontSans, fontSize: 14 }}>
        {[
          { k: '最近在读', active: true },
          { k: '收藏' }, { k: '下载' }, { k: '浏览历史' },
        ].map((x,i) => (
          <div key={i} style={{ color: x.active ? text : textSec, fontWeight: x.active ? 600 : 400,
            position: 'relative', paddingBottom: 4 }}>
            {x.k}
            {x.active && <div style={{ position: 'absolute', bottom: 0, left: '20%', right: '20%', height: 2, background: t.accent }} />}
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, rowGap: 20 }}>
          {shelf.map(b => (
            <div key={b.id}>
              <BookCover book={b} w={'100%'} h={136} dir="A" />
              <div style={{ fontFamily: t.fontSerif, fontSize: 13, color: text, marginTop: 6, fontWeight: 500,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.title}</div>
              <div style={{ fontSize: 10, color: textSec, marginTop: 2, fontFamily: t.fontSans }}>更新 3 章</div>
            </div>
          ))}
          <div style={{ height: 136, borderRadius: 4, border: `1px dashed ${line}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: textSec, fontSize: 14, fontFamily: t.fontSans }}>+ 添加</div>
        </div>
      </div>

      <TabBarA active="shelf" dark={dark} />
    </div>
  );
}

function BookshelfB({ dark = false }) {
  const t = MJ.B;
  const bg = dark ? '#15110a' : t.bg;
  const text = dark ? '#f5ecd6' : t.text;
  const textSec = dark ? 'rgba(245,236,214,0.55)' : t.textSec;
  const line = dark ? 'rgba(245,236,214,0.14)' : t.line;

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      <TopBarB title="书  架" dark={dark}
        right={
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={text} strokeWidth="1.3">
            <rect x="3" y="3" width="12" height="12"/><path d="M3 9h12 M9 3v12"/>
          </svg>
        }
      />

      {/* 续读 · large card 国风*/}
      <div style={{ margin: '0 18px 18px', position: 'relative', overflow: 'hidden',
        borderRadius: 2, background: 'linear-gradient(135deg, #2a1d12 0%, #3a2a1a 100%)',
        padding: 16, display: 'flex', gap: 14 }}>
        <div style={{ position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 12px)' }} />
        <BookCover book={BOOKS[3]} w={64} h={88} dir="B" />
        <div style={{ flex: 1, color: '#f5e6c8', position: 'relative' }}>
          <div style={{ fontFamily: t.fontSerif, fontSize: 11, opacity: 0.7, letterSpacing: 3 }}>续  读</div>
          <div style={{ fontFamily: t.fontSerif, fontSize: 18, marginTop: 6, letterSpacing: 3, fontWeight: 500 }}>剑 来</div>
          <div style={{ fontFamily: t.fontSerif, fontSize: 12, opacity: 0.65, marginTop: 6, letterSpacing: 1 }}>卷一 · 第三章 · 倒 悬 山</div>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(245,230,200,0.3)' }}>
              <div style={{ width: '3%', height: 1, background: t.accent }} />
            </div>
            <div style={{ fontFamily: t.fontSerif, fontSize: 12, color: '#f5e6c8', letterSpacing: 2 }}>翻 阅 →</div>
          </div>
        </div>
      </div>

      {/* tabs sung style */}
      <div style={{ display: 'flex', gap: 22, padding: '0 18px 14px' }}>
        {['最 近 卷','已 收','已 下','历 史'].map((k, i) => (
          <div key={i} style={{ fontFamily: t.fontSerif, fontSize: 14, letterSpacing: 2,
            color: i === 0 ? text : textSec, fontWeight: i === 0 ? 500 : 400,
            position: 'relative', paddingBottom: 4 }}>
            {k}
            {i === 0 && <div style={{ position: 'absolute', bottom: 0, left: '25%', right: '25%', height: 2, background: t.accent }} />}
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 18px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, rowGap: 20 }}>
          {BOOKS.slice(0,6).map(b => (
            <div key={b.id}>
              <BookCover book={b} w={'100%'} h={136} dir="B" />
              <div style={{ fontFamily: t.fontSerif, fontSize: 13, color: text, marginTop: 8, letterSpacing: 1,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.title}</div>
              <div style={{ fontFamily: t.fontSerif, fontSize: 10, color: textSec, marginTop: 3, letterSpacing: 1 }}>更 三 章</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── search A ───
function SearchA({ dark = false }) {
  const t = MJ.A;
  const bg = dark ? '#0e0c0a' : '#fff';
  const text = dark ? '#f4ece0' : t.text;
  const textSec = dark ? 'rgba(255,255,255,0.55)' : t.textSec;
  const surfaceAlt = dark ? 'rgba(255,255,255,0.04)' : t.surfaceAlt;
  const line = dark ? 'rgba(255,255,255,0.08)' : t.line;
  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      {/* search bar */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '10px 16px', gap: 10 }}>
        <svg width="18" height="18" viewBox="0 0 22 22" fill="none" stroke={text} strokeWidth="1.5" strokeLinecap="round"><path d="M13 4L6 11l7 7"/></svg>
        <div style={{ flex: 1, height: 36, background: surfaceAlt, borderRadius: 4,
          display: 'flex', alignItems: 'center', padding: '0 10px', gap: 8 }}>
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke={textSec} strokeWidth="1.5" strokeLinecap="round">
            <circle cx="8" cy="8" r="5"/><path d="M12 12l4 4"/>
          </svg>
          <span style={{ fontSize: 13, color: text, fontFamily: t.fontSans }}>辰东</span>
          <div style={{ width: 1, height: 14, background: t.accent, marginLeft: 2 }} />
        </div>
        <div style={{ fontSize: 13, color: t.accent, fontFamily: t.fontSans }}>搜索</div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* suggestions */}
        <div style={{ padding: '6px 16px' }}>
          {['辰东 · 遮天','辰东 · 完美世界','辰东 · 圣墟','辰东 · 深空彼岸'].map((s, i) => (
            <div key={i} style={{ padding: '10px 0', borderBottom: `1px solid ${line}`,
              display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke={textSec} strokeWidth="1.3"><circle cx="6" cy="6" r="4"/><path d="M10 10l3 3"/></svg>
              <div style={{ fontSize: 14, color: text, fontFamily: t.fontSans }}>
                <span style={{ color: t.accent }}>{s.split(' · ')[0]}</span>
                <span> · {s.split(' · ')[1]}</span>
              </div>
            </div>
          ))}
        </div>

        <SectionHeader label="热门搜索" dir="A" />
        <div style={{ padding: '0 16px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['万古神帝','诡秘之主','剑来','深空彼岸','大奉打更人','宿命之环','光阴之外','重生之都市修仙'].map((s, i) => (
            <div key={i} style={{ padding: '6px 12px', background: surfaceAlt, borderRadius: 4,
              fontSize: 12, color: text, fontFamily: t.fontSans, display: 'flex', alignItems: 'center', gap: 6 }}>
              {i < 3 && <span style={{ color: t.accent, fontWeight: 600, fontFamily: t.fontSerif }}>{i+1}</span>}
              {s}
            </div>
          ))}
        </div>

        <SectionHeader label="搜索历史" dir="A" action="清空" />
        <div style={{ padding: '0 16px 16px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['玄幻','辰东','完美世界','重生都市','修仙'].map((s, i) => (
            <div key={i} style={{ padding: '5px 10px', border: `1px solid ${line}`, borderRadius: 3,
              fontSize: 12, color: textSec, fontFamily: t.fontSans }}>{s}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { BookshelfA, BookshelfB, SearchA });
