// Book detail screens

function DetailA({ dark = false }) {
  const t = MJ.A;
  const bg = dark ? '#0e0c0a' : '#fff';
  const text = dark ? '#f4ece0' : t.text;
  const textSec = dark ? 'rgba(255,255,255,0.55)' : t.textSec;
  const surfaceAlt = dark ? 'rgba(255,255,255,0.04)' : t.surfaceAlt;
  const line = dark ? 'rgba(255,255,255,0.08)' : t.line;
  const book = BOOKS[1]; // 诡秘之主

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      {/* top nav */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '10px 16px', gap: 10 }}>
        <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke={text} strokeWidth="1.5" strokeLinecap="round"><path d="M13 4L6 11l7 7"/></svg>
        <div style={{ flex: 1 }} />
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke={text} strokeWidth="1.4" strokeLinecap="round"><circle cx="10" cy="5" r="1.4"/><circle cx="10" cy="10" r="1.4"/><circle cx="10" cy="15" r="1.4"/></svg>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* header */}
        <div style={{ display: 'flex', gap: 18, padding: '12px 20px 20px' }}>
          <BookCover book={book} w={96} h={130} dir="A" />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontFamily: t.fontSerif, fontSize: 22, fontWeight: 700, color: text, lineHeight: 1.3 }}>{book.title}</div>
            <div style={{ fontSize: 12, color: textSec, marginTop: 6, fontFamily: t.fontSans }}>
              {book.author} <span style={{ color: t.textTer }}>·</span> 著
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              <Tag dir="A">{book.tag}</Tag>
              <Tag dir="A">{book.status}</Tag>
              <Tag dir="A" strong>神作</Tag>
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', gap: 18, marginTop: 12 }}>
              <Stat n={book.rating} lbl="评分" dir="A" dark={dark} />
              <Stat n={book.words} lbl="字数" dir="A" dark={dark} />
              <Stat n={book.chapters} lbl="章节" dir="A" dark={dark} />
            </div>
          </div>
        </div>

        {/* actions */}
        <div style={{ display: 'flex', gap: 10, padding: '0 16px 16px' }}>
          <div style={{ flex: 1, height: 44, borderRadius: 4, border: `1px solid ${t.accent}`,
            color: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: t.fontSans, fontSize: 14 }}>加入书架</div>
          <div style={{ flex: 2, height: 44, borderRadius: 4, background: t.accent, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: t.fontSans, fontSize: 14, letterSpacing: 2 }}>开始阅读</div>
        </div>

        {/* intro */}
        <div style={{ padding: '0 20px', borderTop: `6px solid ${surfaceAlt}`, paddingTop: 18 }}>
          <div style={{ fontFamily: t.fontSerif, fontSize: 15, fontWeight: 600, color: text, marginBottom: 10, letterSpacing: 0.5 }}>作品简介</div>
          <div style={{ fontSize: 13, color: textSec, lineHeight: 1.75, fontFamily: t.fontSans }}>
            蒸汽与机械的浪潮中,谁能触及非凡?历史和黑暗的迷雾里,又是谁在呢喃低语?我从诡秘中醒来,发现自己面对着一个全新的世界…… <span style={{ color: t.accent }}>展开 ›</span>
          </div>
        </div>

        {/* chapter preview */}
        <div style={{ padding: '24px 20px 12px', borderTop: `6px solid ${surfaceAlt}`, marginTop: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ fontFamily: t.fontSerif, fontSize: 15, fontWeight: 600, color: text, letterSpacing: 0.5 }}>最新章节</div>
            <Tag dir="A" style={{ marginLeft: 8 }}>2 小时前</Tag>
            <div style={{ flex: 1 }} />
            <div style={{ fontSize: 12, color: textSec, fontFamily: t.fontSans }}>目录 {book.chapters} ›</div>
          </div>
          <div style={{ fontFamily: t.fontSerif, fontSize: 14, color: text, marginTop: 10, lineHeight: 1.6 }}>
            第 1394 章 完美的旅途
          </div>
        </div>

        {/* reviews */}
        <div style={{ padding: '16px 20px 24px', borderTop: `6px solid ${surfaceAlt}`, marginTop: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ fontFamily: t.fontSerif, fontSize: 15, fontWeight: 600, color: text }}>精彩书评</div>
            <div style={{ flex: 1 }} />
            <div style={{ fontSize: 12, color: textSec, fontFamily: t.fontSans }}>1.2 万条 ›</div>
          </div>
          {[
            { u: '长夜将至', t: '愚者说,他是克莱恩,也是周明瑞。一个人,两个世界。真正的神作。' },
            { u: '观山海', t: '伏笔和细节把控到极致,世界观越读越宏大。' },
          ].map((r, i) => (
            <div key={i} style={{ marginTop: 14, paddingBottom: 14, borderBottom: i < 1 ? `1px solid ${line}` : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%',
                  background: t.accentSoft, color: t.accent,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: t.fontSerif, fontSize: 12 }}>{r.u[0]}</div>
                <div style={{ fontSize: 12, color: text, fontFamily: t.fontSans }}>{r.u}</div>
                <div style={{ color: t.accent, fontSize: 12 }}>★★★★★</div>
              </div>
              <div style={{ fontSize: 13, color: textSec, marginTop: 8, lineHeight: 1.6, fontFamily: t.fontSans }}>{r.t}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ n, lbl, dir, dark }) {
  const t = MJ[dir];
  return (
    <div>
      <div style={{ fontFamily: t.fontSerif, fontSize: 17, fontWeight: 600, color: dark ? '#f4ece0' : t.text }}>{n}</div>
      <div style={{ fontSize: 10, color: dark ? 'rgba(255,255,255,0.45)' : t.textTer, marginTop: 2, fontFamily: t.fontSans, letterSpacing: 1 }}>{lbl}</div>
    </div>
  );
}

function DetailB({ dark = false }) {
  const t = MJ.B;
  const bg = dark ? '#15110a' : t.bg;
  const text = dark ? '#f5ecd6' : t.text;
  const textSec = dark ? 'rgba(245,236,214,0.55)' : t.textSec;
  const line = dark ? 'rgba(245,236,214,0.14)' : t.line;
  const book = BOOKS[3]; // 剑来

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '12px 18px', gap: 10 }}>
        <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke={text} strokeWidth="1.3" strokeLinecap="round"><path d="M13 4L6 11l7 7"/></svg>
        <div style={{ flex: 1 }} />
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={text} strokeWidth="1.3"><path d="M4 8c0-2 2-4 5-4s5 2 5 4-2 4-5 4h-3l-2 2v-2c0-1-1-2-1-2"/></svg>
        <div style={{ width: 14 }} />
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={text} strokeWidth="1.3" strokeLinecap="round"><circle cx="9" cy="4" r="1.2"/><circle cx="9" cy="9" r="1.2"/><circle cx="9" cy="14" r="1.2"/></svg>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* 国风 hero */}
        <div style={{ margin: '6px 18px 0', position: 'relative', borderRadius: 2, overflow: 'hidden',
          height: 200, background: 'linear-gradient(155deg, #3a2a1a 0%, #6a5030 100%)',
          padding: 20 }}>
          <div style={{ position: 'absolute', inset: 0,
            backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 12px)' }} />
          <div style={{ display: 'flex', gap: 18, position: 'relative' }}>
            <BookCover book={book} w={96} h={128} dir="B" />
            <div style={{ flex: 1, color: '#f5e6c8', paddingTop: 4 }}>
              <div style={{ fontFamily: t.fontSerif, fontSize: 24, fontWeight: 500, letterSpacing: 4 }}>{book.title}</div>
              <div style={{ fontFamily: t.fontSerif, fontSize: 12, marginTop: 6, opacity: 0.75, letterSpacing: 2 }}>{book.author} · 仙侠</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                <div style={{ padding: '2px 8px', border: '1px solid rgba(245,230,200,0.4)', color: '#f5e6c8', fontSize: 11,
                  fontFamily: t.fontSerif, letterSpacing: 1 }}>{book.status}</div>
                <div style={{ padding: '2px 8px', background: t.accent, color: '#fff', fontSize: 11,
                  fontFamily: t.fontSerif, letterSpacing: 1 }}>经 典</div>
              </div>
            </div>
          </div>
        </div>

        {/* stats ribbon */}
        <div style={{ margin: '16px 18px 0', display: 'flex',
          border: `1px solid ${line}`, borderRadius: 2,
          background: dark ? 'rgba(245,236,214,0.03)' : t.surface }}>
          {[
            { n: '九 ·四', lbl: '评 分' },
            { n: '九二〇', lbl: '万 字' },
            { n: '一六〇二', lbl: '章 节' },
            { n: '四八万', lbl: '在 读' },
          ].map((x, i) => (
            <React.Fragment key={i}>
              {i > 0 && <div style={{ width: 1, background: line }} />}
              <div style={{ flex: 1, padding: '12px 4px', textAlign: 'center' }}>
                <div style={{ fontFamily: t.fontSerif, fontSize: 14, color: text, fontWeight: 500, letterSpacing: 1 }}>{x.n}</div>
                <div style={{ fontFamily: t.fontSerif, fontSize: 10, color: textSec, marginTop: 4, letterSpacing: 3 }}>{x.lbl}</div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* intro with red leading */}
        <div style={{ padding: '22px 20px 12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 3, height: 14, background: t.accent }} />
            <div style={{ fontFamily: t.fontSerif, fontSize: 16, color: text, letterSpacing: 4, fontWeight: 500 }}>简 述</div>
          </div>
          <div style={{ fontFamily: t.fontSerif, fontSize: 14, color: text, lineHeight: 2, letterSpacing: 1 }}>
            大千世界,无奇不有。我陈平安,唯有一剑,可开天门。云海 · 剑气 · 山河,皆在这一卷之中。
          </div>
        </div>

        {/* latest chapter */}
        <div style={{ padding: '8px 20px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ width: 3, height: 14, background: t.accent }} />
            <div style={{ fontFamily: t.fontSerif, fontSize: 16, color: text, letterSpacing: 4, fontWeight: 500 }}>最 新</div>
            <div style={{ flex: 1 }} />
            <div style={{ fontFamily: t.fontSerif, fontSize: 12, color: textSec, letterSpacing: 2 }}>目 录 →</div>
          </div>
          <div style={{ padding: '12px 14px', border: `1px solid ${line}`, borderRadius: 2,
            background: dark ? 'rgba(245,236,214,0.03)' : t.surface }}>
            <div style={{ fontFamily: t.fontSerif, fontSize: 14, color: text, letterSpacing: 1 }}>第 一 六 〇 二 章 · 万 剑 归 宗</div>
            <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, marginTop: 6, letterSpacing: 1 }}>三 小 时 前 · 更新</div>
          </div>
        </div>

        {/* CTA buttons — fixed style */}
        <div style={{ padding: '6px 18px 24px' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1, height: 46, border: `1px solid ${t.accent}`, color: t.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: t.fontSerif, fontSize: 15, letterSpacing: 6, borderRadius: 1 }}>入 架</div>
            <div style={{ flex: 2, height: 46, background: t.accent, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: t.fontSerif, fontSize: 15, letterSpacing: 10, paddingLeft: 10, borderRadius: 1,
              boxShadow: '0 4px 12px rgba(181,66,53,0.25)' }}>翻 阅</div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DetailA, DetailB });
