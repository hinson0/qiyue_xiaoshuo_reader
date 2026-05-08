// App — canvas composition, Tweaks, and all artboards

// ─── Tweaks / editable defaults ───────────────────────────────
const TWEAKS = /*EDITMODE-BEGIN*/{
  "accentA": "#a37a3b",
  "accentB": "#b54235",
  "readerFont": 18,
  "readerTheme": "rice",
  "darkMode": false,
  "bookstoreLayout": "classic",
  "fontFamily": "serif-sans"
}/*EDITMODE-END*/;

// Apply tweaks to MJ tokens live
function applyTweaks(tw) {
  MJ.A.accent = tw.accentA;
  MJ.A.accentSoft = hexToSoft(tw.accentA);
  MJ.B.accent = tw.accentB;
  MJ.B.accentSoft = hexToSoft(tw.accentB);
  if (tw.fontFamily === 'all-sans') {
    MJ.A.fontSerif = MJ.A.fontSans;
    MJ.B.fontSerif = MJ.B.fontSans;
  } else if (tw.fontFamily === 'all-serif') {
    MJ.A.fontSans = MJ.A.fontSerif;
  }
}
function hexToSoft(hex) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `rgba(${r},${g},${b},0.1)`;
}

function TweakPanel({ tw, setTw, visible }) {
  if (!visible) return null;
  const card = {
    position: 'fixed', right: 20, bottom: 20, width: 260, zIndex: 200,
    background: '#fff', borderRadius: 8, padding: 14,
    boxShadow: '0 20px 60px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.06)',
    fontFamily: '-apple-system, system-ui', fontSize: 12, color: '#1a1612',
  };
  const row = { marginBottom: 12 };
  const label = { fontSize: 11, color: 'rgba(0,0,0,0.55)', marginBottom: 6, letterSpacing: 0.5 };
  const seg = (opts, val, onChange) => (
    <div style={{ display: 'flex', gap: 4, borderRadius: 5, background: '#f3f1ec', padding: 2 }}>
      {opts.map(o => (
        <div key={o.k} onClick={() => onChange(o.k)}
          style={{ flex: 1, padding: '6px 4px', textAlign: 'center', borderRadius: 4,
            background: val === o.k ? '#fff' : 'transparent',
            boxShadow: val === o.k ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
            cursor: 'pointer', fontSize: 11 }}>{o.l}</div>
      ))}
    </div>
  );
  return (
    <div style={card}>
      <div style={{ fontWeight: 600, marginBottom: 12, letterSpacing: 0.3 }}>Tweaks</div>
      <div style={row}>
        <div style={label}>方向 A 主题色 · 墨金</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['#a37a3b','#b45c1e','#5a6e40','#2e4a5c','#7a3a5a'].map(c => (
            <div key={c} onClick={() => setTw({...tw, accentA: c})}
              style={{ width: 28, height: 28, borderRadius: 14, background: c,
                border: tw.accentA === c ? '2px solid #000' : '2px solid transparent',
                cursor: 'pointer' }} />
          ))}
        </div>
      </div>
      <div style={row}>
        <div style={label}>方向 B 主题色 · 朱砂</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['#b54235','#8e3a20','#6b3a5c','#2e4a5c','#5a4a1a'].map(c => (
            <div key={c} onClick={() => setTw({...tw, accentB: c})}
              style={{ width: 28, height: 28, borderRadius: 14, background: c,
                border: tw.accentB === c ? '2px solid #000' : '2px solid transparent',
                cursor: 'pointer' }} />
          ))}
        </div>
      </div>
      <div style={row}>
        <div style={label}>深色 / 浅色</div>
        {seg([{k: false, l: '浅色'}, {k: true, l: '深色'}], tw.darkMode, v => setTw({...tw, darkMode: v}))}
      </div>
      <div style={row}>
        <div style={label}>阅读页 字号 · {tw.readerFont}</div>
        <input type="range" min="14" max="26" value={tw.readerFont}
          onChange={e => setTw({...tw, readerFont: parseInt(e.target.value)})}
          style={{ width: '100%' }} />
      </div>
      <div style={row}>
        <div style={label}>阅读页 背景</div>
        {seg([
          { k: 'white', l: '白' }, { k: 'cream', l: '米' },
          { k: 'rice', l: '纸' }, { k: 'green', l: '青' }, { k: 'ink', l: '墨' },
        ], tw.readerTheme, v => setTw({...tw, readerTheme: v}))}
      </div>
      <div style={row}>
        <div style={label}>字体族</div>
        {seg([
          { k: 'serif-sans', l: '宋+苹方' },
          { k: 'all-serif', l: '全宋' },
          { k: 'all-sans', l: '全黑体' },
        ], tw.fontFamily, v => setTw({...tw, fontFamily: v}))}
      </div>
    </div>
  );
}

// ─── Artboard helper — pairs iOS + Android ────────────────────
function Pair({ ios, android, dark }) {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
      <IOSDevice dark={dark} width={340} height={740}>{ios}</IOSDevice>
      <AndroidDevice dark={dark} width={340} height={740}>{android}</AndroidDevice>
    </div>
  );
}

function FrameIOS({ children, dark, width = 340, height = 740 }) {
  return <IOSDevice dark={dark} width={width} height={height}>{children}</IOSDevice>;
}
function FrameAnd({ children, dark, width = 340, height = 740 }) {
  return <AndroidDevice dark={dark} width={width} height={height}>{children}</AndroidDevice>;
}

// ─── Root ────────────────────────────────────────────────────
function App() {
  const [tw, setTw] = React.useState(TWEAKS);
  const [edit, setEdit] = React.useState(false);

  React.useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode') setEdit(true);
      if (e.data.type === '__deactivate_edit_mode') setEdit(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  React.useEffect(() => {
    applyTweaks(tw);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: tw }, '*');
  }, [tw]);

  applyTweaks(tw);
  const dark = tw.darkMode;
  const rFont = tw.readerFont;
  const rTheme = tw.readerTheme;

  const W = 340, H = 740;

  return (
    <>
      <DesignCanvas>
        <DCSection id="intro" title="墨卷 · 小说 App" subtitle="方向 A · 克制 · 男频 · iOS+Android">
          <DCArtboard id="note" label="设计说明" width={420} height={H}>
            <div style={{ padding: 28, height: '100%', boxSizing: 'border-box', background: '#fff',
              fontFamily: '-apple-system, system-ui', color: '#1a1612', overflow: 'auto' }}>
              <div style={{ fontFamily: MJ.A.fontSerif, fontSize: 30, fontWeight: 600, letterSpacing: 1 }}>墨 卷</div>
              <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.55)', marginTop: 4, letterSpacing: 1 }}>男频小说 App · 10 屏 · 方向 A · 克制</div>
              <div style={{ height: 1, background: 'rgba(0,0,0,0.08)', margin: '20px 0' }} />
              <div style={{ fontSize: 13, lineHeight: 1.8 }}>
                <b>方向 A · 克制</b><br/>
                纯白底,极细分隔线,底 Tab 导航。思源宋体标题 + 苹方正文。墨金色 (#a37a3b) 作为唯一强调色,用于按钮、进度、排名。主打现代阅读工具的高可读与效率。
                <div style={{ height: 14 }} />
                <b>共有的细节</b><br/>
                · 书封:占位板(渐变+斜纹+首字大字)<br/>
                · 男频偏好明确标注<br/>
                · 阅读页支持 5 种纸色主题<br/>
                · 打开 Tweaks 可改主题色、字号、字体、深浅
              </div>
              <div style={{ height: 1, background: 'rgba(0,0,0,0.08)', margin: '20px 0' }} />
              <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.5)', lineHeight: 1.7 }}>
                拖动画布平移 · 滚动缩放 · 点击任意屏右上 ↗ 放大查看 · ←/→ 切换
              </div>
            </div>
          </DCArtboard>
        </DCSection>

        <DCSection id="auth" title="注册 / 登录">
          <DCArtboard id="a-login-ios" label="登录 · iOS" width={W} height={H}><FrameIOS dark={dark}><LoginA dark={dark} /></FrameIOS></DCArtboard>
          <DCArtboard id="a-login-and" label="登录 · Android" width={W} height={H}><FrameAnd dark={dark}><LoginA dark={dark} /></FrameAnd></DCArtboard>
          <DCArtboard id="a-reg-ios" label="注册 · iOS" width={W} height={H}><FrameIOS dark={dark}><RegisterA dark={dark} /></FrameIOS></DCArtboard>
        </DCSection>

        <DCSection id="store" title="书城首页" subtitle="Banner + 分类 + 榜单 + 推荐">
          <DCArtboard id="a-store-ios" label="书城 · iOS" width={W} height={H}><FrameIOS dark={dark}><BookstoreA dark={dark} /></FrameIOS></DCArtboard>
          <DCArtboard id="a-store-and" label="书城 · Android" width={W} height={H}><FrameAnd dark={dark}><BookstoreA dark={dark} /></FrameAnd></DCArtboard>
        </DCSection>

        <DCSection id="cat" title="分类 / 排行榜">
          <DCArtboard id="a-cat" label="分类 · iOS" width={W} height={H}><FrameIOS dark={dark}><CategoryA dark={dark} /></FrameIOS></DCArtboard>
          <DCArtboard id="a-cat-and" label="分类 · Android" width={W} height={H}><FrameAnd dark={dark}><CategoryA dark={dark} /></FrameAnd></DCArtboard>
        </DCSection>

        <DCSection id="detail" title="书籍详情页">
          <DCArtboard id="a-detail" label="详情 · iOS" width={W} height={H}><FrameIOS dark={dark}><DetailA dark={dark} /></FrameIOS></DCArtboard>
          <DCArtboard id="a-detail-and" label="详情 · Android" width={W} height={H}><FrameAnd dark={dark}><DetailA dark={dark} /></FrameAnd></DCArtboard>
        </DCSection>

        <DCSection id="reader" title="阅读页 + 设置浮层">
          <DCArtboard id="a-read" label="阅读 · 白底" width={W} height={H}><FrameIOS dark={dark}><ReaderA dark={dark} bgTheme={rTheme === 'rice' ? 'cream' : rTheme} fontSize={rFont} /></FrameIOS></DCArtboard>
          <DCArtboard id="a-read-panel" label="阅读 · 设置浮层" width={W} height={H}><FrameIOS dark={dark}><ReaderA dark={dark} bgTheme={rTheme === 'rice' ? 'cream' : rTheme} fontSize={rFont} showPanel /></FrameIOS></DCArtboard>
          <DCArtboard id="a-read-night" label="阅读 · 夜间" width={W} height={H}><FrameIOS dark><ReaderA dark /></FrameIOS></DCArtboard>
        </DCSection>

        <DCSection id="toc" title="目录 / 章节列表">
          <DCArtboard id="a-toc" label="目录 · iOS" width={W} height={H}><FrameIOS dark={dark}><TocA dark={dark} /></FrameIOS></DCArtboard>
        </DCSection>

        <DCSection id="shelf" title="书架 / 我的">
          <DCArtboard id="a-shelf" label="书架 · iOS" width={W} height={H}><FrameIOS dark={dark}><BookshelfA dark={dark} /></FrameIOS></DCArtboard>
          <DCArtboard id="a-shelf-and" label="书架 · Android" width={W} height={H}><FrameAnd dark={dark}><BookshelfA dark={dark} /></FrameAnd></DCArtboard>
        </DCSection>

        <DCSection id="search" title="搜索">
          <DCArtboard id="a-search" label="搜索 · iOS" width={W} height={H}><FrameIOS dark={dark}><SearchA dark={dark} /></FrameIOS></DCArtboard>
        </DCSection>
      </DesignCanvas>
      <TweakPanel tw={tw} setTw={setTw} visible={edit} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
