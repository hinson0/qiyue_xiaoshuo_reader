// Table of contents / chapter list

function TocA({ dark = false }) {
  const t = MJ.A;
  const bg = dark ? '#0e0c0a' : '#fff';
  const text = dark ? '#f4ece0' : t.text;
  const textSec = dark ? 'rgba(255,255,255,0.55)' : t.textSec;
  const line = dark ? 'rgba(255,255,255,0.08)' : t.line;

  const chapters = [
    { n: 1, t: '深夜的仪式', s: '免费 · 2020-04', read: true },
    { n: 2, t: '愚者之牌', s: '免费', read: true },
    { n: 3, t: '未经排演的表演', s: '免费', read: true, current: true },
    { n: 4, t: '图书馆', s: '已购' },
    { n: 5, t: '霍伊博士', s: '已购' },
    { n: 6, t: '潜行者', s: '未购' },
    { n: 7, t: '夜色贝克兰德', s: '未购' },
    { n: 8, t: '神秘学家', s: '未购' },
    { n: 9, t: '黑夜女神', s: '未购' },
    { n: 10, t: '血腥的清晨', s: '未购' },
  ];

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '10px 16px 12px', gap: 12 }}>
        <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke={text} strokeWidth="1.5" strokeLinecap="round"><path d="M13 4L6 11l7 7"/></svg>
        <div style={{ fontFamily: t.fontSerif, fontSize: 18, fontWeight: 600, color: text }}>目录</div>
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: 12, color: textSec, fontFamily: t.fontSans }}>倒序</div>
      </div>

      {/* book summary */}
      <div style={{ padding: '0 16px 14px', borderBottom: `1px solid ${line}` }}>
        <div style={{ fontFamily: t.fontSerif, fontSize: 16, fontWeight: 600, color: text }}>诡秘之主</div>
        <div style={{ fontSize: 11, color: textSec, marginTop: 4, fontFamily: t.fontSans }}>
          共 1394 章 · 已完结 · 最新更新 2020-06-28
        </div>
      </div>

      {/* volume header */}
      <div style={{ padding: '14px 16px 8px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ fontFamily: t.fontSerif, fontSize: 13, color: text, fontWeight: 600, letterSpacing: 0.5 }}>第一卷 · 小丑</div>
        <div style={{ flex: 1, height: 1, background: line }} />
        <div style={{ fontSize: 11, color: textSec, fontFamily: t.fontSans }}>1 - 136 章</div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {chapters.map((c, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
            borderBottom: `1px solid ${line}`,
            background: c.current ? t.accentSoft : 'transparent',
          }}>
            <div style={{ width: 24, textAlign: 'right',
              fontFamily: t.fontSerif, fontSize: 14, fontVariantNumeric: 'tabular-nums',
              color: c.current ? t.accent : (c.read ? textSec : text),
              fontWeight: c.current ? 600 : 400 }}>{c.n}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: t.fontSerif, fontSize: 14,
                color: c.current ? t.accent : (c.read ? textSec : text),
                fontWeight: c.current ? 600 : 400 }}>{c.t}</div>
              <div style={{ fontSize: 10, color: textSec, marginTop: 3, fontFamily: t.fontSans, letterSpacing: 0.5 }}>{c.s}</div>
            </div>
            {c.current && <Tag dir="A" strong>在读</Tag>}
          </div>
        ))}
      </div>
    </div>
  );
}

function TocB({ dark = false }) {
  const t = MJ.B;
  const bg = dark ? '#15110a' : t.bg;
  const text = dark ? '#f5ecd6' : t.text;
  const textSec = dark ? 'rgba(245,236,214,0.55)' : t.textSec;
  const line = dark ? 'rgba(245,236,214,0.14)' : t.line;

  const chapters = [
    { n: '一', t: '泥 瓶 巷', read: true },
    { n: '二', t: '铁 锁 井', read: true },
    { n: '三', t: '倒 悬 山', read: true, current: true },
    { n: '四', t: '青 牛 背' },
    { n: '五', t: '龙 须 河' },
    { n: '六', t: '竹 楼' },
    { n: '七', t: '白 玉 京' },
    { n: '八', t: '神 人 洞' },
    { n: '九', t: '落 魄 山' },
    { n: '十', t: '剑 气 长 城' },
  ];

  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '12px 18px 16px', gap: 14 }}>
        <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke={text} strokeWidth="1.3" strokeLinecap="round"><path d="M13 4L6 11l7 7"/></svg>
        <div style={{ fontFamily: t.fontSerif, fontSize: 18, fontWeight: 500, color: text, letterSpacing: 4 }}>目  录</div>
        <div style={{ flex: 1 }} />
        <div style={{ fontFamily: t.fontSerif, fontSize: 12, color: textSec, letterSpacing: 2 }}>倒  序</div>
      </div>

      <div style={{ padding: '0 18px 16px' }}>
        <div style={{ fontFamily: t.fontSerif, fontSize: 17, color: text, letterSpacing: 3, fontWeight: 500 }}>剑  来</div>
        <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, marginTop: 6, letterSpacing: 2 }}>
          共 一 六 〇 二 章 · 连 载 · 近更 三 小时前
        </div>
      </div>

      <div style={{ padding: '12px 18px 10px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 3, height: 12, background: t.accent }} />
        <div style={{ fontFamily: t.fontSerif, fontSize: 14, color: text, letterSpacing: 3, fontWeight: 500 }}>卷 一 · 泥 瓶 巷</div>
        <div style={{ flex: 1, height: 1, background: line }} />
        <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, letterSpacing: 1 }}>一 - 九九</div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {chapters.map((c, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px',
            borderBottom: `1px solid ${line}`,
            background: c.current ? t.accentSoft : 'transparent',
          }}>
            <div style={{ width: 24, textAlign: 'center', fontFamily: t.fontSerif, fontSize: 15,
              color: c.current ? t.accent : (c.read ? textSec : text),
              fontWeight: c.current ? 600 : 400, letterSpacing: 1 }}>{c.n}</div>
            <div style={{ flex: 1, fontFamily: t.fontSerif, fontSize: 14, letterSpacing: 2,
              color: c.current ? t.accent : (c.read ? textSec : text),
              fontWeight: c.current ? 600 : 400 }}>{c.t}</div>
            {c.current && <Tag dir="B" strong>在 读</Tag>}
            {!c.current && !c.read && <span style={{ fontFamily: t.fontSerif, fontSize: 10, color: textSec, letterSpacing: 1 }}>未 读</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { TocA, TocB });
