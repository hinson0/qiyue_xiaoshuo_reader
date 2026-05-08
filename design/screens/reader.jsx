// Reader screen — direction A (clean white) and B (ink / sung)

function ReaderA({ dark = false, bgTheme = 'white', fontSize = 18, showPanel = false }) {
  const t = MJ.A;
  const themes = {
    white:  { bg: '#ffffff', text: '#1a1612' },
    cream:  { bg: '#f7f1e3', text: '#3a2e1c' },
    green:  { bg: '#c8dac3', text: '#1f2a1c' },
    gray:   { bg: '#d7d4cf', text: '#1a1612' },
    night:  { bg: '#111111', text: '#b9b0a2' },
  };
  const theme = dark ? themes.night : themes[bgTheme];

  const paragraphs = [
    '深夜,书房。',
    '克莱恩点燃油灯,昏黄的光晕在墙面上投下颤动的影子。桌上那本灰白色的笔记本还摊开着,最新一页的字迹潦草而慌乱——那不是他的字。',
    '他盯着纸上那行扭曲的文字,缓缓念出声:「愚者的仪式,已经开始了。」',
    '窗外的雨忽然停了。',
    '一种难以言喻的寒意顺着脊背爬上来,克莱恩的手微微颤抖。他抬头望向窗户,那里映出的不是他自己的脸。',
  ];

  return (
    <div style={{ height: '100%', background: theme.bg, position: 'relative',
      display: 'flex', flexDirection: 'column', color: theme.text }}>
      {/* top meta */}
      <div style={{ padding: '10px 20px 6px', display: 'flex', alignItems: 'center',
        fontSize: 11, color: theme.text, opacity: 0.55, fontFamily: t.fontSans, letterSpacing: 1 }}>
        <span>诡秘之主</span>
        <div style={{ flex: 1 }} />
        <span>WiFi · 82%</span>
      </div>

      {/* content */}
      <div style={{ flex: 1, overflow: 'auto', padding: '14px 22px 20px' }}>
        <div style={{ fontFamily: t.fontSerif, fontSize: 22, fontWeight: 600,
          color: theme.text, marginBottom: 22, letterSpacing: 1, lineHeight: 1.4 }}>
          第 一 章 · 深 夜 的 仪 式
        </div>
        <div style={{ fontFamily: t.fontSerif, fontSize: fontSize, color: theme.text,
          lineHeight: 1.9, letterSpacing: 0.4 }}>
          {paragraphs.map((p, i) => (
            <p key={i} style={{ margin: '0 0 1em', textIndent: '2em' }}>{p}</p>
          ))}
        </div>
      </div>

      {/* bottom progress */}
      <div style={{ padding: '8px 20px 14px', fontSize: 11,
        color: theme.text, opacity: 0.55, fontFamily: t.fontSans,
        display: 'flex', alignItems: 'center', letterSpacing: 1 }}>
        <span>23%</span>
        <div style={{ flex: 1, textAlign: 'center' }}>1 / 1394</div>
        <span>21:48</span>
      </div>

      {/* reading panel overlay */}
      {showPanel && (
        <>
          {/* top bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0,
            background: dark ? 'rgba(20,18,16,0.95)' : 'rgba(255,255,255,0.98)',
            borderBottom: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : t.line}`,
            padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 14,
            backdropFilter: 'blur(20px)' }}>
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none" stroke={dark ? '#f4ece0' : t.text} strokeWidth="1.5" strokeLinecap="round"><path d="M13 4L6 11l7 7"/></svg>
            <div style={{ flex: 1, fontFamily: t.fontSerif, fontSize: 14, color: dark ? '#f4ece0' : t.text, fontWeight: 600 }}>第一章 · 深夜的仪式</div>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke={dark ? '#f4ece0' : t.text} strokeWidth="1.4"><path d="M5 8l5-4 5 4v8H5z"/></svg>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke={dark ? '#f4ece0' : t.text} strokeWidth="1.4"><circle cx="10" cy="5" r="1.4"/><circle cx="10" cy="10" r="1.4"/><circle cx="10" cy="15" r="1.4"/></svg>
          </div>
          {/* bottom panel */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0,
            background: dark ? 'rgba(20,18,16,0.95)' : 'rgba(255,255,255,0.98)',
            borderTop: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : t.line}`,
            padding: '12px 16px 20px', backdropFilter: 'blur(20px)' }}>
            {/* prog slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 11, color: dark ? 'rgba(255,255,255,0.5)' : t.textSec, fontFamily: t.fontSans }}>上一章</span>
              <div style={{ flex: 1, height: 2, background: dark ? 'rgba(255,255,255,0.15)' : t.line, borderRadius: 1, position: 'relative' }}>
                <div style={{ width: '23%', height: 2, background: t.accent, borderRadius: 1 }} />
                <div style={{ position: 'absolute', left: '23%', top: -4, width: 10, height: 10, borderRadius: 5, background: t.accent, transform: 'translateX(-50%)' }} />
              </div>
              <span style={{ fontSize: 11, color: dark ? 'rgba(255,255,255,0.5)' : t.textSec, fontFamily: t.fontSans }}>下一章</span>
            </div>
            {/* bg themes */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
              {[
                { k: 'white', c: '#fff', b: 'white' === bgTheme },
                { k: 'cream', c: '#f7f1e3', b: 'cream' === bgTheme },
                { k: 'green', c: '#c8dac3', b: 'green' === bgTheme },
                { k: 'gray',  c: '#d7d4cf', b: 'gray' === bgTheme },
                { k: 'night', c: '#222', b: dark },
              ].map(x => (
                <div key={x.k} style={{ width: 36, height: 36, borderRadius: '50%', background: x.c,
                  border: x.b ? `1.5px solid ${t.accent}` : `1px solid ${t.line}` }} />
              ))}
            </div>
            {/* font size + line height */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
              {[
                { k: 'A-', sub: '字号' },
                { k: '18', hl: true },
                { k: 'A+' },
              ].map((x,i) => (
                <div key={i} style={{
                  flex: x.k === '18' ? 2 : 1, height: 36,
                  background: x.hl ? (dark ? 'rgba(255,255,255,0.08)' : t.surfaceAlt) : 'transparent',
                  border: x.hl ? 'none' : `1px solid ${dark ? 'rgba(255,255,255,0.15)' : t.line}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: dark ? '#f4ece0' : t.text, fontSize: 14, fontFamily: t.fontSans, borderRadius: 4,
                }}>{x.k}</div>
              ))}
            </div>
            {/* bottom row */}
            <div style={{ display: 'flex', justifyContent: 'space-around', paddingTop: 10,
              borderTop: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : t.line}` }}>
              {['目录','亮度','夜间','设置'].map((x, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                  color: dark ? 'rgba(255,255,255,0.6)' : t.textSec, fontSize: 11, fontFamily: t.fontSans }}>
                  <div style={{ width: 24, height: 24, border: `1px solid currentColor`, borderRadius: 4, opacity: 0.6 }} />
                  {x}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Direction B · Reader — 宋体纵向气息 ───
function ReaderB({ bgTheme = 'rice', fontSize = 19, showPanel = false }) {
  const t = MJ.B;
  const themes = {
    rice: { bg: '#f5f0e6', text: '#2a1d12' },
    yellow: { bg: '#ebe0c4', text: '#32220c' },
    ink: { bg: '#15110a', text: '#c9bfa3' },
  };
  const theme = themes[bgTheme] || themes.rice;
  const paragraphs = [
    '陈平安推开柴门,山风吹过,卷起几片枯叶。',
    '小镇的早晨总是这样安静,泥路尚未干透,远处飘着淡淡的炊烟,他深吸一口气,肩上的竹担晃了晃。',
    '铁锁井旁,泥瓶巷的王婆婆正在打水。她抬头看见他,笑着说:「平安,又这么早。」',
    '他点了点头,却没说话。今日他要去一趟倒悬山。师父留下的那柄木剑,他得带去。',
    '山道崎岖,晨雾弥漫。他一步一步走得很稳,像他这些年练剑一样。',
  ];

  return (
    <div style={{ height: '100%', background: theme.bg, color: theme.text,
      position: 'relative', display: 'flex', flexDirection: 'column' }}>
      {/* top */}
      <div style={{ padding: '12px 22px 4px', display: 'flex', alignItems: 'center',
        fontFamily: t.fontSerif, fontSize: 11, color: theme.text, opacity: 0.55, letterSpacing: 3 }}>
        <span>剑 来</span>
        <div style={{ flex: 1 }} />
        <span style={{ letterSpacing: 1 }}>第 一 章</span>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '18px 22px' }}>
        {/* chapter title card */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: theme.text, opacity: 0.55, letterSpacing: 6 }}>第 一 章</div>
          <div style={{ fontFamily: t.fontSerif, fontSize: 22, fontWeight: 500, marginTop: 8, letterSpacing: 6 }}>泥 瓶 巷</div>
          <div style={{ width: 28, height: 1, background: t.accent, margin: '14px auto 0' }} />
        </div>
        <div style={{ fontFamily: t.fontSerif, fontSize: fontSize, lineHeight: 2.1, letterSpacing: 1.5 }}>
          {paragraphs.map((p, i) => (
            <p key={i} style={{ margin: '0 0 1.1em', textIndent: '2em' }}>{p}</p>
          ))}
        </div>
      </div>

      <div style={{ padding: '8px 22px 16px', display: 'flex', alignItems: 'center',
        fontFamily: t.fontSerif, fontSize: 11, color: theme.text, opacity: 0.5, letterSpacing: 2 }}>
        <span>三 · 一 %</span>
        <div style={{ flex: 1, textAlign: 'center', letterSpacing: 2 }}>一 / 一六〇二</div>
        <span>二十一时</span>
      </div>

      {showPanel && (
        <>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: bgTheme === 'ink' ? 'rgba(30,22,14,0.94)' : 'rgba(245,240,230,0.96)',
            borderBottom: `1px solid ${t.line}`, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 14, backdropFilter: 'blur(20px)' }}>
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none" stroke={theme.text} strokeWidth="1.3" strokeLinecap="round"><path d="M13 4L6 11l7 7"/></svg>
            <div style={{ flex: 1, fontFamily: t.fontSerif, fontSize: 14, letterSpacing: 3, color: theme.text }}>泥 瓶 巷</div>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={theme.text} strokeWidth="1.3"><path d="M4 4h10v10H4z M4 8h10 M9 4v10"/></svg>
          </div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0,
            background: bgTheme === 'ink' ? 'rgba(30,22,14,0.94)' : 'rgba(245,240,230,0.96)',
            borderTop: `1px solid ${t.line}`, padding: '14px 18px 20px', backdropFilter: 'blur(20px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, fontFamily: t.fontSerif, fontSize: 11, letterSpacing: 2, color: t.textSec }}>
              <span>上 章</span>
              <div style={{ flex: 1, height: 1, background: t.line, position: 'relative' }}>
                <div style={{ width: '3%', height: 1, background: t.accent }} />
                <div style={{ position: 'absolute', left: '3%', top: -4, width: 2, height: 9, background: t.accent }} />
              </div>
              <span>下 章</span>
            </div>
            {/* paper themes */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
              {[
                { k: '白', c: '#fff' },
                { k: '米', c: '#f5f0e6', b: true },
                { k: '黄', c: '#ebe0c4' },
                { k: '青', c: '#c8dac3' },
                { k: '墨', c: '#1a1612' },
              ].map((x, i) => (
                <div key={i} style={{ flex: 1, height: 40, background: x.c,
                  border: x.b ? `1.5px solid ${t.accent}` : `1px solid ${t.line}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: t.fontSerif, fontSize: 14, letterSpacing: 1,
                  color: x.k === '墨' ? '#c9bfa3' : '#2a1d12' }}>{x.k}</div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-around', paddingTop: 12, borderTop: `1px solid ${t.line}` }}>
              {['目 录','字 号','夜 卷','设 置'].map((x, i) => (
                <div key={i} style={{ fontFamily: t.fontSerif, fontSize: 12, color: t.textSec, letterSpacing: 2 }}>{x}</div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

Object.assign(window, { ReaderA, ReaderB });
