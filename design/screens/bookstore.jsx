// Bookstore home — direction A and B

function BookstoreA({ dark = false }) {
  const t = MJ.A;
  const bg = dark ? '#0e0c0a' : '#fff';
  const text = dark ? '#f4ece0' : t.text;
  const textSec = dark ? 'rgba(255,255,255,0.55)' : t.textSec;
  const surfaceAlt = dark ? 'rgba(255,255,255,0.04)' : t.surfaceAlt;
  const line = dark ? 'rgba(255,255,255,0.08)' : t.line;

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      {/* top bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px 12px' }}>
        <div style={{ fontFamily: t.fontSerif, fontSize: 22, fontWeight: 600, color: text, letterSpacing: 2 }}>书城</div>
        <div style={{ fontSize: 14, color: textSec, fontFamily: t.fontSans, marginLeft: 4 }}>男频</div>
        <svg width="10" height="10" viewBox="0 0 10 10" fill={textSec}><path d="M1 3l4 4 4-4"/></svg>
        <div style={{ flex: 1 }} />
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={text} strokeWidth="1.5" strokeLinecap="round">
          <circle cx="9" cy="9" r="6"/><path d="M14 14l4 4"/>
        </svg>
      </div>

      {/* secondary tabs */}
      <div style={{ display: 'flex', gap: 22, padding: '0 16px 12px', fontFamily: t.fontSans, fontSize: 14 }}>
        {[
          { k: '精选', active: true },
          { k: '玄幻' }, { k: '都市' }, { k: '科幻' }, { k: '历史' },
        ].map((x, i) => (
          <div key={i} style={{
            color: x.active ? text : textSec,
            fontWeight: x.active ? 600 : 400,
            position: 'relative', paddingBottom: 4,
          }}>{x.k}
            {x.active && <div style={{ position: 'absolute', bottom: 0, left: '30%', right: '30%', height: 2, background: t.accent }} />}
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* banner */}
        <div style={{ margin: '4px 16px 0', height: 140, borderRadius: 6, overflow: 'hidden',
          background: 'linear-gradient(120deg, #1f2d3a 0%, #3a5a76 60%, #6b8aa8 100%)',
          position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: 16, color: '#fff' }}>
          <div style={{ position: 'absolute', inset: 0,
            backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 12px)' }} />
          <div style={{ position: 'relative', fontFamily: t.fontSerif, fontSize: 11, opacity: 0.7, letterSpacing: 3, marginBottom: 6 }}>编辑推荐 · 周</div>
          <div style={{ position: 'relative', fontFamily: t.fontSerif, fontSize: 22, fontWeight: 600, letterSpacing: 1 }}>诡秘之主</div>
          <div style={{ position: 'relative', fontSize: 12, opacity: 0.82, fontFamily: t.fontSans, marginTop: 4 }}>蒸汽与机械浪潮中,谁能触及非凡 · 爱潜水的乌贼</div>
          {/* pagination dots */}
          <div style={{ position: 'absolute', bottom: 12, right: 14, display: 'flex', gap: 4 }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{ width: i === 0 ? 12 : 4, height: 4, borderRadius: 2, background: i === 0 ? '#fff' : 'rgba(255,255,255,0.4)' }} />
            ))}
          </div>
        </div>

        {/* quick grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, padding: '20px 16px 4px' }}>
          {[
            { icon: '榜', k: '排行榜' },
            { icon: '分', k: '分类' },
            { icon: '免', k: '免费' },
            { icon: '完', k: '完结' },
          ].map((x,i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 40, height: 40, borderRadius: 4, background: t.accentSoft,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: t.accent, fontFamily: t.fontSerif, fontSize: 16 }}>{x.icon}</div>
              <div style={{ fontSize: 11, color: textSec, fontFamily: t.fontSans }}>{x.k}</div>
            </div>
          ))}
        </div>

        {/* ranking */}
        <SectionHeader label="热力榜" sub="每 10 分钟更新" dir="A" action="查看全部" />
        <div style={{ padding: '0 16px' }}>
          {BOOKS.slice(0,3).map((b, i) => (
            <div key={b.id} style={{ display: 'flex', gap: 12, padding: '8px 0',
              borderBottom: i < 2 ? `1px solid ${line}` : 'none' }}>
              <div style={{ width: 22, textAlign: 'center',
                fontFamily: t.fontSerif, fontSize: 20, fontWeight: 600,
                color: i === 0 ? t.accent : text, lineHeight: 1.2, marginTop: 4 }}>{i+1}</div>
              <BookCover book={b} w={52} h={70} dir="A" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: t.fontSerif, fontSize: 15, fontWeight: 600, color: text, marginBottom: 4 }}>{b.title}</div>
                <div style={{ fontSize: 11, color: textSec, fontFamily: t.fontSans, marginBottom: 6,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {b.author} · {b.tag} · {b.status}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Tag dir="A">{b.hot || '热度'}</Tag>
                  <span style={{ fontSize: 11, color: t.accent, fontFamily: t.fontSans }}>★ {b.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* editor picks — horizontal scroll */}
        <SectionHeader label="编辑精选" sub="主编 · 一目" dir="A" action="更多" />
        <div style={{ display: 'flex', gap: 12, padding: '0 16px 4px', overflowX: 'auto' }}>
          {BOOKS.slice(3,8).map(b => (
            <div key={b.id} style={{ width: 84, flexShrink: 0 }}>
              <BookCover book={b} w={84} h={112} dir="A" />
              <div style={{ fontFamily: t.fontSerif, fontSize: 13, color: text, marginTop: 6, fontWeight: 500,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.title}</div>
              <div style={{ fontSize: 10, color: textSec, fontFamily: t.fontSans, marginTop: 2,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.author}</div>
            </div>
          ))}
        </div>

        {/* waterfall recommend */}
        <SectionHeader label="猜你在追" sub="基于阅读口味" dir="A" />
        <div style={{ padding: '0 16px 24px' }}>
          {BOOKS.slice(0,2).map((b, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, padding: '10px 0',
              borderBottom: `1px solid ${line}` }}>
              <BookCover book={b} w={68} h={90} dir="A" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: t.fontSerif, fontSize: 15, fontWeight: 600, color: text }}>{b.title}</div>
                <div style={{ fontSize: 12, color: textSec, fontFamily: t.fontSans, marginTop: 4,
                  display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.5 }}>
                  {b.desc || '一个跨越八百年的复仇与重生,天才少年踏碎九天。'}
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 8, alignItems: 'center' }}>
                  <Tag dir="A">{b.tag}</Tag>
                  <Tag dir="A">{b.words}</Tag>
                  <div style={{ flex: 1 }} />
                  <div style={{ fontSize: 11, color: t.accent, fontFamily: t.fontSans, border: `1px solid ${t.accent}`, padding: '2px 8px', borderRadius: 3 }}>立即阅读</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <TabBarA active="bookstore" dark={dark} />
    </div>
  );
}

// ─────────── Direction B · Bookstore ───────────
function BookstoreB({ dark = false }) {
  const t = MJ.B;
  const bg = dark ? '#15110a' : t.bg;
  const text = dark ? '#f5ecd6' : t.text;
  const textSec = dark ? 'rgba(245,236,214,0.55)' : t.textSec;
  const line = dark ? 'rgba(245,236,214,0.14)' : t.line;

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      <TopBarB title="墨  卷" dark={dark}
        right={
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke={text} strokeWidth="1.2">
            <circle cx="9" cy="9" r="6"/><path d="M14 14l4 4"/>
          </svg>
        }
      />

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* hero banner — full bleed */}
        <div style={{ margin: '0 18px', position: 'relative', borderRadius: 2, overflow: 'hidden',
          background: 'linear-gradient(120deg, #1a1612 0%, #3a2518 60%, #4a3020 100%)',
          height: 180, padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div style={{ position: 'absolute', inset: 0,
            backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 14px)' }} />
          {/* vertical title */}
          <div style={{ position: 'absolute', top: 18, right: 18,
            writingMode: 'vertical-rl', fontFamily: t.fontSerif,
            color: '#f5e6c8', fontSize: 24, letterSpacing: 8, lineHeight: 1.1 }}>剑 来</div>
          <div style={{ position: 'absolute', top: 18, left: 18, width: 32, height: 32,
            border: `1.5px solid ${t.accent}`, borderRadius: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: t.fontSerif, fontSize: 16, color: t.accent }}>荐</div>
          <div style={{ position: 'relative', fontFamily: t.fontSerif, fontSize: 13, color: 'rgba(245,230,200,0.75)', letterSpacing: 3 }}>烽火戏诸侯 · 仙侠</div>
          <div style={{ position: 'relative', fontFamily: t.fontSerif, fontSize: 14, color: '#f5e6c8', marginTop: 6, letterSpacing: 2, lineHeight: 1.6 }}>
            大千世界,无奇不有。我陈平安,愿守本心。
          </div>
        </div>

        {/* category chips — 男频 flavor */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '22px 18px 8px' }}>
          {['玄 幻','都 市','科 幻','仙 侠','悬 疑','历 史','奇 幻','军 事'].map((k, i) => (
            <div key={i} style={{
              padding: '6px 14px', borderRadius: 1,
              border: `1px solid ${line}`, background: dark ? 'rgba(245,236,214,0.03)' : t.surface,
              fontFamily: t.fontSerif, fontSize: 13, color: text, letterSpacing: 2,
            }}>{k}</div>
          ))}
        </div>

        {/* 榜 · 朱砂 ranking  */}
        <SectionHeader label="风 云 榜" sub="本周热读" dir="B" action="查看" />
        <div style={{ padding: '0 18px' }}>
          {BOOKS.slice(0,3).map((b, i) => (
            <div key={b.id} style={{ display: 'flex', gap: 14, padding: '12px 0',
              borderBottom: i < 2 ? `1px solid ${line}` : 'none', alignItems: 'center' }}>
              {/* sung rank */}
              <div style={{ position: 'relative', width: 28, textAlign: 'center' }}>
                <div style={{ fontFamily: t.fontSerif, fontSize: 24, fontWeight: 600,
                  color: i === 0 ? t.accent : (i === 1 ? '#8e6b3a' : textSec), lineHeight: 1 }}>
                  {['一','二','三'][i]}
                </div>
                <div style={{ fontFamily: t.fontSerif, fontSize: 10, color: textSec, letterSpacing: 1, marginTop: 2 }}>
                  {['甲','乙','丙'][i]}
                </div>
              </div>
              <BookCover book={b} w={56} h={76} dir="B" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: t.fontSerif, fontSize: 16, fontWeight: 500, color: text, letterSpacing: 1 }}>{b.title}</div>
                <div style={{ fontFamily: t.fontSerif, fontSize: 12, color: textSec, marginTop: 4, letterSpacing: 1,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {b.author} · {b.tag}
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                  <Tag dir="B" strong={i === 0}>{b.hot || '热'}</Tag>
                  <Tag dir="B">{b.words}</Tag>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* editor picks */}
        <SectionHeader label="精 选" sub="主编手札" dir="B" action="更多" />
        <div style={{ display: 'flex', gap: 14, padding: '0 18px 4px', overflowX: 'auto' }}>
          {BOOKS.slice(3,8).map(b => (
            <div key={b.id} style={{ width: 88, flexShrink: 0 }}>
              <BookCover book={b} w={88} h={118} dir="B" />
              <div style={{ fontFamily: t.fontSerif, fontSize: 13, color: text, marginTop: 8, letterSpacing: 1,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.title}</div>
              <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, marginTop: 2, letterSpacing: 1,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.author}</div>
            </div>
          ))}
        </div>

        {/* 为你卷  */}
        <SectionHeader label="为 你 卷" sub="" dir="B" />
        <div style={{ padding: '0 18px 24px' }}>
          {BOOKS.slice(5,7).map((b, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, padding: '12px 0',
              borderBottom: `1px solid ${line}` }}>
              <BookCover book={b} w={66} h={88} dir="B" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: t.fontSerif, fontSize: 15, color: text, letterSpacing: 1, fontWeight: 500 }}>{b.title}</div>
                <div style={{ fontFamily: t.fontSerif, fontSize: 12, color: textSec, marginTop: 6,
                  display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.7, letterSpacing: 0.5 }}>
                  {b.desc || '千年宿命,一局棋,一壶酒,一卷书。'}
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 8, alignItems: 'center' }}>
                  <Tag dir="B">{b.tag}</Tag>
                  <Tag dir="B">{b.status}</Tag>
                  <div style={{ flex: 1 }} />
                  <div style={{ fontFamily: t.fontSerif, fontSize: 12, color: t.accent, letterSpacing: 2 }}>翻 阅 →</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { BookstoreA, BookstoreB });
