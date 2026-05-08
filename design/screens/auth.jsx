// Login / Register screens — direction A and B

// ───────────── Direction A · Login (iOS) ─────────────
function LoginA({ platform = 'ios', dark = false }) {
  const t = MJ.A;
  const bg = dark ? '#0e0c0a' : '#fff';
  const text = dark ? '#f4ece0' : t.text;
  const textSec = dark ? 'rgba(255,255,255,0.5)' : t.textSec;
  const line = dark ? 'rgba(255,255,255,0.12)' : t.line;
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: bg, padding: '80px 28px 28px' }}>
      {/* logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 60 }}>
        <div style={{ width: 36, height: 36, borderRadius: 4, background: t.accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontFamily: t.fontSerif, fontSize: 22, fontWeight: 600 }}>墨</div>
        <div style={{ fontFamily: t.fontSerif, fontSize: 16, color: text, letterSpacing: 4 }}>墨 卷</div>
      </div>

      <div style={{ fontFamily: t.fontSerif, fontSize: 30, fontWeight: 600, color: text, letterSpacing: 1, lineHeight: 1.3 }}>
        欢迎回来
      </div>
      <div style={{ fontSize: 14, color: textSec, marginTop: 8, fontFamily: t.fontSans }}>
        登录后继续你的阅读旅程
      </div>

      {/* fields */}
      <div style={{ marginTop: 44 }}>
        <div style={{ fontSize: 12, color: textSec, fontFamily: t.fontSans, marginBottom: 8 }}>手机号</div>
        <div style={{ borderBottom: `1px solid ${line}`, paddingBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 16, color: text }}>+86</span>
          <span style={{ fontSize: 16, color: text, fontVariantNumeric: 'tabular-nums' }}>138 8888 0000</span>
          <div style={{ flex: 1 }} />
          <div style={{ width: 2, height: 18, background: t.accent }} />
        </div>
      </div>
      <div style={{ marginTop: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontSize: 12, color: textSec, fontFamily: t.fontSans, marginBottom: 8 }}>验证码</div>
          <div style={{ fontSize: 12, color: t.accent, fontFamily: t.fontSans }}>获取验证码</div>
        </div>
        <div style={{ borderBottom: `1px solid ${line}`, paddingBottom: 10, display: 'flex', gap: 14 }}>
          {['8','2','4','6'].map((d,i) => (
            <div key={i} style={{ fontSize: 20, color: text, fontVariantNumeric: 'tabular-nums', fontFamily: t.fontSans }}>{d}</div>
          ))}
          <div style={{ width: 12, height: 20, borderBottom: `2px solid ${t.accent}`, marginTop: -4 }} />
        </div>
      </div>

      {/* primary CTA */}
      <div style={{ marginTop: 48, height: 48, background: t.accent, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 15, fontFamily: t.fontSans, letterSpacing: 3, borderRadius: 4 }}>登 录</div>

      {/* alt actions */}
      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', fontSize: 12, color: textSec, fontFamily: t.fontSans }}>
        <span>密码登录</span>
        <span>遇到问题?</span>
      </div>

      <div style={{ flex: 1 }} />

      {/* social */}
      <div style={{ textAlign: 'center', fontSize: 11, color: textSec, letterSpacing: 1, marginBottom: 18, fontFamily: t.fontSans }}>
        其他方式登录
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginBottom: 28 }}>
        {['微','Q','A'].map((x,i) => (
          <div key={i} style={{ width: 42, height: 42, borderRadius: 21, border: `1px solid ${line}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, color: textSec, fontFamily: t.fontSans }}>{x}</div>
        ))}
      </div>
      <div style={{ textAlign: 'center', fontSize: 11, color: dark ? 'rgba(255,255,255,0.35)' : t.textTer, letterSpacing: 0.5, fontFamily: t.fontSans, lineHeight: 1.6 }}>
        登录即表示同意《用户协议》和《隐私政策》
      </div>
    </div>
  );
}

// ───────────── Direction A · Register ─────────────
function RegisterA({ dark = false }) {
  const t = MJ.A;
  const bg = dark ? '#0e0c0a' : '#fff';
  const text = dark ? '#f4ece0' : t.text;
  const textSec = dark ? 'rgba(255,255,255,0.5)' : t.textSec;
  const line = dark ? 'rgba(255,255,255,0.12)' : t.line;
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: bg, padding: '76px 28px 28px' }}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke={text} strokeWidth="1.5" strokeLinecap="round" style={{ marginBottom: 36 }}>
        <path d="M13 4L6 11l7 7"/>
      </svg>
      <div style={{ fontFamily: t.fontSerif, fontSize: 30, fontWeight: 600, color: text, letterSpacing: 1 }}>创建账号</div>
      <div style={{ fontSize: 14, color: textSec, marginTop: 8, fontFamily: t.fontSans }}>用手机号快速注册</div>

      <div style={{ marginTop: 40 }}>
        {[
          { label: '昵称', value: '一夜观山', hint: '2-16 字' },
          { label: '手机号', value: '138 8888 0000', hint: '' },
          { label: '验证码', value: '8 2 4 6', hint: '获取验证码', right: true },
          { label: '密码', value: '••••••••', hint: '至少 8 位' },
        ].map((f, i) => (
          <div key={i} style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div style={{ fontSize: 12, color: textSec, marginBottom: 8, fontFamily: t.fontSans }}>{f.label}</div>
              {f.hint && <div style={{ fontSize: 11, color: f.right ? t.accent : textSec, fontFamily: t.fontSans }}>{f.hint}</div>}
            </div>
            <div style={{ borderBottom: `1px solid ${line}`, paddingBottom: 8 }}>
              <span style={{ fontSize: 15, color: text, fontFamily: t.fontSans }}>{f.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* gender quick pick — 男频偏好 */}
      <div style={{ marginTop: 6, marginBottom: 6 }}>
        <div style={{ fontSize: 12, color: textSec, marginBottom: 10, fontFamily: t.fontSans }}>阅读偏好</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1, height: 40, borderRadius: 4, border: `1.5px solid ${t.accent}`,
            background: t.accentSoft, color: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontFamily: t.fontSans }}>男频</div>
          <div style={{ flex: 1, height: 40, borderRadius: 4, border: `1px solid ${line}`,
            color: textSec, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontFamily: t.fontSans }}>女频</div>
          <div style={{ flex: 1, height: 40, borderRadius: 4, border: `1px solid ${line}`,
            color: textSec, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontFamily: t.fontSans }}>全部</div>
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ marginTop: 20, height: 48, background: t.accent, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 15, fontFamily: t.fontSans, letterSpacing: 3, borderRadius: 4 }}>注 册</div>
      <div style={{ marginTop: 14, textAlign: 'center', fontSize: 12, color: textSec, fontFamily: t.fontSans }}>
        已有账号? <span style={{ color: t.accent }}>去登录</span>
      </div>
    </div>
  );
}

// ───────────── Direction B · Login (sung / ink) ─────────────
function LoginB({ dark = false }) {
  const t = MJ.B;
  const bg = dark ? '#15110a' : t.bg;
  const text = dark ? '#f5ecd6' : t.text;
  const textSec = dark ? 'rgba(245,236,214,0.55)' : t.textSec;
  const line = dark ? 'rgba(245,236,214,0.14)' : t.line;
  return (
    <div style={{ height: '100%', background: bg, position: 'relative',
      backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(181,66,53,0.06) 0%, transparent 60%)',
      display: 'flex', flexDirection: 'column', padding: '60px 32px 24px' }}>
      {/* seal-style logo */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20, marginBottom: 30 }}>
        <div style={{ position: 'relative', width: 72, height: 72,
          border: `2px solid ${t.accent}`, borderRadius: 4,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: dark ? 'transparent' : 'rgba(181,66,53,0.04)' }}>
          <div style={{ fontFamily: t.fontSerif, fontSize: 40, color: t.accent, fontWeight: 600, lineHeight: 1 }}>墨</div>
        </div>
      </div>
      {/* vertical title */}
      <div style={{ textAlign: 'center', fontFamily: t.fontSerif, fontSize: 26,
        color: text, letterSpacing: 18, fontWeight: 500, paddingLeft: 18 }}>墨 卷</div>
      <div style={{ textAlign: 'center', fontFamily: t.fontSerif, fontSize: 12,
        color: textSec, letterSpacing: 6, marginTop: 8, paddingLeft: 6 }}>万卷书 · 一壶茶</div>

      <div style={{ marginTop: 52 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 10,
          borderBottom: `1px solid ${line}` }}>
          <span style={{ fontFamily: t.fontSerif, fontSize: 13, color: textSec, letterSpacing: 3 }}>手机</span>
          <span style={{ width: 1, height: 14, background: line }} />
          <span style={{ fontSize: 16, color: text, fontFamily: t.fontSans, letterSpacing: 1 }}>+86 138 8888 0000</span>
        </div>
        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 10,
          borderBottom: `1px solid ${line}` }}>
          <span style={{ fontFamily: t.fontSerif, fontSize: 13, color: textSec, letterSpacing: 3 }}>密码</span>
          <span style={{ width: 1, height: 14, background: line }} />
          <span style={{ fontSize: 16, color: text, fontFamily: t.fontSans, letterSpacing: 3 }}>••••••••</span>
          <div style={{ flex: 1 }} />
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={textSec} strokeWidth="1.2">
            <circle cx="8" cy="8" r="3"/><path d="M1 8c2-3.5 4-5 7-5s5 1.5 7 5c-2 3.5-4 5-7 5s-5-1.5-7-5z"/>
          </svg>
        </div>
      </div>

      {/* CTA — red brush block */}
      <div style={{ marginTop: 44, position: 'relative' }}>
        <div style={{ height: 46, background: t.accent, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: t.fontSerif, fontSize: 18, letterSpacing: 14, paddingLeft: 14, borderRadius: 1,
          boxShadow: '0 4px 12px rgba(181,66,53,0.25)' }}>入 卷</div>
      </div>
      <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between',
        fontFamily: t.fontSerif, fontSize: 13, color: textSec, letterSpacing: 2 }}>
        <span>验证码登录</span>
        <span>忘记密码</span>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
        <div style={{ flex: 1, height: 1, background: line }} />
        <div style={{ fontFamily: t.fontSerif, fontSize: 11, color: textSec, letterSpacing: 3 }}>其 他</div>
        <div style={{ flex: 1, height: 1, background: line }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 32 }}>
        {['微','Q','A'].map((x,i) => (
          <div key={i} style={{ width: 40, height: 40, borderRadius: 2, border: `1px solid ${line}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: t.fontSerif, color: textSec, fontSize: 15 }}>{x}</div>
        ))}
      </div>
      <div style={{ marginTop: 22, textAlign: 'center', fontFamily: t.fontSerif,
        fontSize: 11, color: dark ? 'rgba(245,236,214,0.4)' : t.textTer, letterSpacing: 1 }}>
        入卷即表同意 《用户协议》《隐私政策》
      </div>
    </div>
  );
}

// ───────────── Direction B · Register ─────────────
function RegisterB({ dark = false }) {
  const t = MJ.B;
  const bg = dark ? '#15110a' : t.bg;
  const text = dark ? '#f5ecd6' : t.text;
  const textSec = dark ? 'rgba(245,236,214,0.55)' : t.textSec;
  const line = dark ? 'rgba(245,236,214,0.14)' : t.line;
  const fieldStyle = { display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 10, borderBottom: `1px solid ${line}`, marginBottom: 22 };
  const lblStyle = { fontFamily: t.fontSerif, fontSize: 13, color: textSec, letterSpacing: 3, width: 40 };
  const sepStyle = { width: 1, height: 14, background: line };
  return (
    <div style={{ height: '100%', background: bg, display: 'flex', flexDirection: 'column', padding: '60px 32px 28px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
        <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke={text} strokeWidth="1.3" strokeLinecap="round">
          <path d="M13 4L6 11l7 7"/>
        </svg>
        <div style={{ fontFamily: t.fontSerif, fontSize: 13, color: textSec, letterSpacing: 3 }}>返 回</div>
      </div>

      <div style={{ fontFamily: t.fontSerif, fontSize: 26, color: text, letterSpacing: 8, fontWeight: 500 }}>新 开 卷 册</div>
      <div style={{ marginTop: 6, fontFamily: t.fontSerif, fontSize: 12, color: textSec, letterSpacing: 3 }}>填写以下信息,即可入卷</div>

      <div style={{ marginTop: 38 }}>
        <div style={fieldStyle}>
          <span style={lblStyle}>笔 名</span>
          <span style={sepStyle} />
          <span style={{ fontFamily: t.fontSerif, fontSize: 15, color: text, letterSpacing: 2 }}>一 夜 观 山</span>
        </div>
        <div style={fieldStyle}>
          <span style={lblStyle}>手 机</span>
          <span style={sepStyle} />
          <span style={{ fontSize: 15, color: text, fontFamily: t.fontSans }}>+86 138 8888 0000</span>
        </div>
        <div style={fieldStyle}>
          <span style={lblStyle}>验 证</span>
          <span style={sepStyle} />
          <span style={{ fontSize: 15, color: text, fontFamily: t.fontSans, letterSpacing: 6 }}>8 2 4 6</span>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: t.fontSerif, fontSize: 12, color: t.accent, letterSpacing: 2 }}>获取 58s</div>
        </div>
        <div style={fieldStyle}>
          <span style={lblStyle}>口 令</span>
          <span style={sepStyle} />
          <span style={{ fontSize: 15, color: text, letterSpacing: 4 }}>••••••••</span>
        </div>
      </div>

      <div style={{ marginTop: 10, fontFamily: t.fontSerif, fontSize: 13, color: textSec, letterSpacing: 3, marginBottom: 12 }}>喜 好 · 选 其 一</div>
      <div style={{ display: 'flex', gap: 10 }}>
        {[
          { k: '男频', active: true },
          { k: '女频' },
          { k: '全部' },
        ].map((x, i) => (
          <div key={i} style={{
            flex: 1, height: 40, borderRadius: 1,
            border: `1px solid ${x.active ? t.accent : line}`,
            background: x.active ? t.accentSoft : 'transparent',
            color: x.active ? t.accent : textSec,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: t.fontSerif, fontSize: 14, letterSpacing: 4,
          }}>{x.k}</div>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ height: 46, background: t.accent, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: t.fontSerif, fontSize: 18, letterSpacing: 14, paddingLeft: 14,
        boxShadow: '0 4px 12px rgba(181,66,53,0.25)' }}>落 墨</div>
      <div style={{ marginTop: 14, textAlign: 'center', fontFamily: t.fontSerif, fontSize: 12, color: textSec, letterSpacing: 2 }}>
        已 有 卷 册? <span style={{ color: t.accent }}>去 入 卷</span>
      </div>
    </div>
  );
}

Object.assign(window, { LoginA, RegisterA, LoginB, RegisterB });
