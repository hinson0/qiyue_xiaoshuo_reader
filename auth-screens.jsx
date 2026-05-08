// 登录 / 注册 — 极简留白(顶部 logo + 中央表单 + 底部第三方)

const Logo = ({ accent, size = 56 }) => (
  <div style={{
    width: size, height: size, borderRadius: 14,
    background: accent, color: '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: '"Songti SC", "Source Han Serif", serif',
    fontWeight: 700, fontSize: size * 0.5, letterSpacing: 1,
    boxShadow: `0 8px 20px ${accent}33`,
  }}>读</div>
);

// 第三方登录圆形按钮
const SocialBtn = ({ kind }) => {
  const cfg = {
    wechat: {
      bg: '#07C160', label: '微信',
      glyph: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">
          <path d="M8.7 4C5 4 2 6.5 2 9.7c0 1.7 1 3.3 2.6 4.4l-.5 1.7 2-1c.6.2 1.3.3 2 .3.2 0 .4 0 .6-.1-.1-.4-.2-.8-.2-1.2 0-2.7 2.7-4.9 6-4.9.3 0 .5 0 .8.1C14.7 6 12 4 8.7 4zM6.4 8.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm4.4 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm10.7 5.4c0-2.6-2.5-4.7-5.7-4.7s-5.7 2.1-5.7 4.7c0 2.6 2.5 4.7 5.7 4.7.7 0 1.3-.1 1.9-.3l1.7.9-.5-1.5c1.5-1 2.6-2.4 2.6-3.8zm-7.4-.6a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4zm3.6 0a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"/>
        </svg>
      ),
    },
    qq: {
      bg: '#1AA0F1', label: 'QQ',
      glyph: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">
          <path d="M12 2c-3.6 0-6.5 2.9-6.5 6.5 0 1.3.4 2.5 1 3.5-.6.6-1.5 2-1.7 3.4-.2 1.5.6 1.6 1.4.5.3-.4.7-1 1-1.5.4 1.1 1.1 2 2 2.7-.6.2-1.5.8-1.5 1.4 0 .4.5.7 2 .7h4.6c1.5 0 2-.3 2-.7 0-.6-.9-1.2-1.5-1.4.9-.7 1.6-1.6 2-2.7.3.5.7 1.1 1 1.5.8 1.1 1.6 1 1.4-.5-.2-1.4-1.1-2.8-1.7-3.4.6-1 1-2.2 1-3.5C18.5 4.9 15.6 2 12 2z"/>
        </svg>
      ),
    },
  }[kind];
  return (
    <button
      aria-label={cfg.label}
      style={{
        width: 44, height: 44, borderRadius: '50%',
        background: cfg.bg, border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
      }}
    >
      {cfg.glyph}
    </button>
  );
};

const PhoneField = ({ t, phone, setPhone, allowClear = true }) => (
  <div>
    <label style={{ fontSize: 11, color: t.muted, letterSpacing: 1 }}>手机号</label>
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      borderBottom: `1.5px solid ${t.border}`,
      paddingTop: 6, paddingBottom: 8,
    }}>
      <span style={{ fontSize: 15, color: t.text, fontWeight: 600 }}>+86</span>
      <span style={{ width: 1, height: 14, background: t.border }} />
      <input
        value={phone}
        onChange={e => setPhone(e.target.value)}
        placeholder="请输入手机号"
        style={{
          flex: 1, border: 'none', outline: 'none', background: 'transparent',
          fontSize: 17, fontWeight: 500, color: t.text,
          fontFamily: 'inherit', letterSpacing: 1,
        }}
      />
      {allowClear && phone && (
        <button
          onClick={() => setPhone('')}
          style={{
            width: 18, height: 18, borderRadius: '50%',
            background: t.muted, border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 0,
          }}
        >
          <Icon name="close" size={10} color="#fff" stroke={2.5} />
        </button>
      )}
    </div>
  </div>
);

const CodeField = ({ t, code, setCode, valid, countdown, sendCode, placeholder = '请输入 6 位验证码' }) => (
  <div>
    <label style={{ fontSize: 11, color: t.muted, letterSpacing: 1 }}>验证码</label>
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      borderBottom: `1.5px solid ${t.border}`,
      paddingTop: 6, paddingBottom: 8,
    }}>
      <input
        value={code}
        onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
        placeholder={placeholder}
        style={{
          flex: 1, border: 'none', outline: 'none', background: 'transparent',
          fontSize: 17, fontWeight: 500, color: t.text,
          fontFamily: 'inherit', letterSpacing: 4,
        }}
      />
      <button
        onClick={sendCode}
        disabled={!valid || countdown > 0}
        style={{
          background: 'none', border: 'none', padding: '4px 0',
          fontSize: 13, fontWeight: 600,
          color: valid && countdown === 0 ? t.accent : t.muted,
          cursor: valid && countdown === 0 ? 'pointer' : 'default',
          fontFamily: 'inherit',
        }}
      >
        {countdown > 0 ? `重新发送 ${countdown}s` : '获取验证码'}
      </button>
    </div>
  </div>
);

const AgreementRow = ({ t, agree, setAgree, kind = 'login' }) => (
  <div style={{
    display: 'flex', alignItems: 'flex-start', gap: 8,
    fontSize: 11, color: t.muted, lineHeight: 1.6,
  }}>
    <button
      onClick={() => setAgree(!agree)}
      style={{
        width: 14, height: 14, marginTop: 2, padding: 0,
        border: `1.5px solid ${agree ? t.accent : t.border}`,
        background: agree ? t.accent : 'transparent',
        borderRadius: 3, flexShrink: 0, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {agree && <Icon name="check" size={9} color="#fff" stroke={3} />}
    </button>
    <span>
      已阅读并同意 <span style={{ color: t.accent }}>《用户协议》</span>
      {kind === 'register' ? '、' : '和'}
      <span style={{ color: t.accent }}>《隐私政策》</span>
      {kind === 'register' && (
        <>和<span style={{ color: t.accent }}>《儿童信息保护规则》</span></>
      )}
    </span>
  </div>
);

// ──────────────────────────────────────────────────────
// 登录页
// ──────────────────────────────────────────────────────
const LoginScreen = ({ theme = 'tomato', prefilled = true }) => {
  const t = THEMES[theme];
  const [phone, setPhone] = React.useState(prefilled ? '138 8888 8888' : '');
  const [code, setCode] = React.useState(prefilled ? '8472' : '');
  const [agree, setAgree] = React.useState(true);
  const [countdown, setCountdown] = React.useState(prefilled ? 47 : 0);
  const valid = phone.replace(/\s/g, '').length >= 11;
  const canSubmit = valid && code.length >= 4 && agree;

  const sendCode = () => {
    if (!valid || countdown > 0) return;
    setCountdown(60);
    const iv = setInterval(() => {
      setCountdown(c => { if (c <= 1) { clearInterval(iv); return 0; } return c - 1; });
    }, 1000);
  };

  return (
    <div style={{
      background: t.bg, minHeight: '100%', height: '100%',
      fontFamily: '"PingFang SC", system-ui', color: t.text,
      display: 'flex', flexDirection: 'column',
      padding: '0 28px',
    }}>
      <div style={{ paddingTop: 14, marginLeft: -8 }}>
        <button style={{
          background: 'none', border: 'none', padding: 8, cursor: 'pointer',
          display: 'flex', alignItems: 'center',
        }}>
          <Icon name="close" size={22} color={t.text} />
        </button>
      </div>

      <div style={{ marginTop: 24, marginBottom: 36 }}>
        <Logo accent={t.accent} size={52} />
        <h1 style={{
          margin: '20px 0 6px', fontSize: 26, fontWeight: 700,
          fontFamily: '"Songti SC", "Source Han Serif", serif',
          letterSpacing: 1,
        }}>欢迎回来</h1>
        <p style={{ margin: 0, fontSize: 13, color: t.sub }}>
          登录后同步阅读进度与书签
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <PhoneField t={t} phone={phone} setPhone={setPhone} />
        <CodeField t={t} code={code} setCode={setCode} valid={valid} countdown={countdown} sendCode={sendCode} />
      </div>

      <button style={{
        marginTop: 36, height: 48, borderRadius: 24, border: 'none',
        background: t.accent,
        opacity: canSubmit ? 1 : 0.35,
        color: '#fff', fontSize: 15, fontWeight: 600,
        fontFamily: 'inherit', letterSpacing: 4, cursor: 'pointer',
        transition: 'opacity 0.2s',
      }}>登 录</button>

      <div style={{ marginTop: 14 }}>
        <AgreementRow t={t} agree={agree} setAgree={setAgree} kind="login" />
      </div>

      <div style={{ marginTop: 22, fontSize: 13, color: t.sub, textAlign: 'center' }}>
        还没有账号? <span style={{ color: t.accent, fontWeight: 600 }}>立即注册</span>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{
        paddingBottom: 36, paddingTop: 20,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          fontSize: 11, color: t.muted, width: '100%',
        }}>
          <span style={{ flex: 1, height: 1, background: t.border }} />
          <span>其他登录方式</span>
          <span style={{ flex: 1, height: 1, background: t.border }} />
        </div>
        <div style={{ display: 'flex', gap: 28 }}>
          <SocialBtn kind="wechat" />
          <SocialBtn kind="qq" />
        </div>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────
// 注册页
// ──────────────────────────────────────────────────────
const RegisterScreen = ({ theme = 'tomato' }) => {
  const t = THEMES[theme];
  const [phone, setPhone] = React.useState('');
  const [code, setCode] = React.useState('');
  const [nick, setNick] = React.useState('');
  const [agree, setAgree] = React.useState(false);
  const [countdown, setCountdown] = React.useState(0);
  const valid = phone.replace(/\s/g, '').length >= 11;
  const canSubmit = valid && code.length === 6 && agree;

  const sendCode = () => {
    if (!valid || countdown > 0) return;
    setCountdown(60);
    const iv = setInterval(() => {
      setCountdown(c => { if (c <= 1) { clearInterval(iv); return 0; } return c - 1; });
    }, 1000);
  };

  return (
    <div style={{
      background: t.bg, minHeight: '100%', height: '100%',
      fontFamily: '"PingFang SC", system-ui', color: t.text,
      display: 'flex', flexDirection: 'column',
      padding: '0 28px',
    }}>
      <div style={{ paddingTop: 14, marginLeft: -8 }}>
        <button style={{
          background: 'none', border: 'none', padding: 8, cursor: 'pointer',
          display: 'flex', alignItems: 'center',
        }}>
          <Icon name="back" size={22} color={t.text} />
        </button>
      </div>

      <div style={{ marginTop: 24, marginBottom: 30 }}>
        <Logo accent={t.accent} size={52} />
        <h1 style={{
          margin: '20px 0 6px', fontSize: 26, fontWeight: 700,
          fontFamily: '"Songti SC", "Source Han Serif", serif',
          letterSpacing: 1,
        }}>创建账号</h1>
        <p style={{ margin: 0, fontSize: 13, color: t.sub }}>
          开启你的阅读之旅
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <PhoneField t={t} phone={phone} setPhone={setPhone} />
        <CodeField t={t} code={code} setCode={setCode} valid={valid} countdown={countdown} sendCode={sendCode} placeholder="6 位短信验证码" />
        <div>
          <label style={{ fontSize: 11, color: t.muted, letterSpacing: 1 }}>昵称(选填)</label>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            borderBottom: `1.5px solid ${t.border}`,
            paddingTop: 6, paddingBottom: 8,
          }}>
            <input
              value={nick}
              onChange={e => setNick(e.target.value.slice(0, 16))}
              placeholder="给自己起个名字"
              style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                fontSize: 17, fontWeight: 500, color: t.text,
                fontFamily: 'inherit',
              }}
            />
            <span style={{ fontSize: 11, color: t.muted }}>{nick.length}/16</span>
          </div>
        </div>
      </div>

      <button style={{
        marginTop: 32, height: 48, borderRadius: 24, border: 'none',
        background: t.accent,
        opacity: canSubmit ? 1 : 0.35,
        color: '#fff', fontSize: 15, fontWeight: 600,
        fontFamily: 'inherit', letterSpacing: 4, cursor: 'pointer',
      }}>注 册</button>

      <div style={{ marginTop: 14 }}>
        <AgreementRow t={t} agree={agree} setAgree={setAgree} kind="register" />
      </div>

      <div style={{ marginTop: 22, fontSize: 13, color: t.sub, textAlign: 'center' }}>
        已有账号? <span style={{ color: t.accent, fontWeight: 600 }}>返回登录</span>
      </div>

      <div style={{ flex: 1 }} />
    </div>
  );
};

Object.assign(window, { LoginScreen, RegisterScreen });
