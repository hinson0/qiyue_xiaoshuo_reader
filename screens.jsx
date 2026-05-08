// 屏幕组件 — 首页、搜索、详情、阅读、用户面板
// 三种风格变体由 props.theme 切换:'tomato' | 'paper' | 'modern'

const THEMES = {
  tomato: {
    name: '番茄白净',
    bg: '#fff',
    cardBg: '#fff',
    softBg: 'oklch(0.97 0.008 40)',
    text: 'oklch(0.18 0.005 40)',
    sub: 'oklch(0.5 0.01 40)',
    muted: 'oklch(0.65 0.01 40)',
    border: 'oklch(0.93 0.005 40)',
    accent: '#FF5722',
    accentSoft: 'oklch(0.96 0.04 35)',
  },
  paper: {
    name: '米黄护眼',
    bg: '#F7F1E3',
    cardBg: '#FBF6E8',
    softBg: '#F2EAD3',
    text: 'oklch(0.25 0.02 60)',
    sub: 'oklch(0.45 0.02 60)',
    muted: 'oklch(0.6 0.015 60)',
    border: 'oklch(0.85 0.02 60)',
    accent: '#8B5A3C',
    accentSoft: '#E8DCC4',
  },
  modern: {
    name: '现代年轻',
    bg: '#FAFAFA',
    cardBg: '#fff',
    softBg: 'oklch(0.96 0.01 250)',
    text: 'oklch(0.18 0.01 250)',
    sub: 'oklch(0.45 0.015 250)',
    muted: 'oklch(0.6 0.015 250)',
    border: 'oklch(0.92 0.008 250)',
    accent: 'oklch(0.55 0.18 260)',
    accentSoft: 'oklch(0.96 0.03 260)',
  },
};

// ──────────────────────────────────────────────────────
// 首页 — Google / 百度 风格 (大 Logo + 居中搜索框 + 最近阅读)
// ──────────────────────────────────────────────────────
const HomeScreen = ({ theme = 'tomato', loggedIn = true, showCategories = true }) => {
  const t = THEMES[theme];
  const recent = BOOKS.filter(b => b.progress > 0).slice(0, 5);
  return (
    <div style={{
      background: t.bg, minHeight: '100%',
      fontFamily: '"PingFang SC", system-ui', color: t.text,
      display: 'flex', flexDirection: 'column',
    }}>
      {/* 顶部右侧:用户入口(类似 Google 右上角) */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
        gap: 14, padding: '14px 16px',
        minHeight: 48,
      }}>
        <span style={{ fontSize: 13, color: t.sub, cursor: 'pointer' }}>书架</span>
        <span style={{ fontSize: 13, color: t.sub, cursor: 'pointer' }}>历史</span>
        <div style={{
          width: 24, height: 24, display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(3, 1fr)',
          gap: 2, padding: 0,
        }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} style={{ background: t.muted, borderRadius: '50%', opacity: 0.5 }} />
          ))}
        </div>
        {loggedIn ? (
          <Avatar size={30} name="林" accent={t.accent} />
        ) : (
          <button style={{
            padding: '7px 16px', borderRadius: 6,
            border: 'none', background: t.accent,
            fontSize: 13, color: '#fff', fontFamily: 'inherit',
            fontWeight: 600, cursor: 'pointer',
          }}>登录</button>
        )}
      </div>

      {/* 中央 Logo + 搜索框 */}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '40px 24px 0',
      }}>
        {/* 大 Logo */}
        <div style={{
          display: 'flex', alignItems: 'baseline', gap: 4,
          marginBottom: 32,
        }}>
          <span style={{
            fontFamily: '"Songti SC", "Source Han Serif", serif',
            fontSize: 64, fontWeight: 700, lineHeight: 1,
            color: t.accent, letterSpacing: 4,
          }}>读</span>
          <span style={{
            fontSize: 22, color: t.sub, letterSpacing: 4,
            fontFamily: '"DIN Alternate", "Avenir Next", sans-serif',
            fontWeight: 300, paddingLeft: 8,
          }}>reader</span>
        </div>

        {/* 搜索框 (Google 圆角胶囊风) */}
        <div style={{
          width: '100%', maxWidth: 460,
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 16px',
          borderRadius: 999,
          background: t.cardBg,
          border: `1px solid ${t.border}`,
          boxShadow: '0 1px 6px rgba(32,33,36,0.08)',
        }}>
          <Icon name="search" size={18} color={t.muted} />
          <span style={{ flex: 1, fontSize: 15, color: t.muted }}>搜书名、作者或关键词</span>
          <div style={{
            width: 1, height: 20, background: t.border,
          }} />
          <Icon name="text_a" size={18} color={t.accent} stroke={2.2} />
        </div>

        {/* 两个按钮 (Google "搜索" + "手气不错" 风格) */}
        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          <button style={{
            padding: '9px 18px', borderRadius: 6, border: 'none',
            background: t.softBg, fontSize: 13, color: t.text,
            fontFamily: 'inherit', fontWeight: 500, cursor: 'pointer',
            border: `1px solid ${t.border}`,
          }}>随便看看</button>
          <button style={{
            padding: '9px 18px', borderRadius: 6, border: 'none',
            background: t.softBg, fontSize: 13, color: t.text,
            fontFamily: 'inherit', fontWeight: 500, cursor: 'pointer',
            border: `1px solid ${t.border}`,
          }}>今日推荐</button>
        </div>

        {/* 热搜小提示 */}
        <div style={{
          marginTop: 20, fontSize: 11, color: t.muted,
          display: 'flex', alignItems: 'center', gap: 6,
          maxWidth: '100%', overflowX: 'auto', whiteSpace: 'nowrap',
          scrollbarWidth: 'none',
        }}>
          <Icon name="flame_fill" size={11} color={t.accent} />
          <span style={{ flexShrink: 0 }}>热搜:</span>
          {['诡秘之主', '剑来', '万古神帝', '凡人修仙', '剑神录'].map((q, i) => (
            <React.Fragment key={q}>
              {i > 0 && <span style={{ color: t.border, flexShrink: 0 }}>·</span>}
              <span style={{ color: t.sub, flexShrink: 0 }}>{q}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 底部:最近阅读 (上下列表,默认 3 条) + 热门推荐 (默认 5 条) */}
      <div style={{ padding: '20px 16px 16px' }}>
        <div style={{
          display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
          padding: '0 0 10px',
        }}>
          <h3 style={{
            margin: 0, fontSize: 13, fontWeight: 600, color: t.sub,
            letterSpacing: 1,
          }}>最近阅读</h3>
          <span style={{ fontSize: 12, color: t.muted }}>查看全部 ›</span>
        </div>
        {recent.slice(0, 3).map((b, i, arr) => (
          <div key={b.id} style={{
            display: 'flex', gap: 12, padding: '10px 0',
            borderBottom: i < arr.length - 1 ? `1px solid ${t.border}` : 'none',
            alignItems: 'center',
          }}>
            <BookCover book={b} w={44} h={60} radius={4} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: 14, fontWeight: 600, color: t.text,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                marginBottom: 3,
              }}>{b.title}</div>
              <div style={{
                fontSize: 11, color: t.muted, marginBottom: 6,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              }}>{b.lastChapter}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ flex: 1 }}>
                  <ProgressBar pct={b.progress} accent={t.accent} bg={t.softBg} height={3} />
                </div>
                <span style={{ fontSize: 11, color: t.sub, fontWeight: 600 }}>
                  {Math.round(b.progress * 100)}%
                </span>
              </div>
            </div>
            <button style={{
              padding: '6px 12px', borderRadius: 999, border: `1px solid ${t.accent}`,
              background: 'transparent', color: t.accent, fontSize: 12,
              fontFamily: 'inherit', fontWeight: 600, cursor: 'pointer', flexShrink: 0,
            }}>续读</button>
          </div>
        ))}

        {/* 热门推荐 */}
        <div style={{ display: 'none' }} />
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────
// 搜索页
// ──────────────────────────────────────────────────────
const SearchScreen = ({ theme = 'tomato', state = 'idle' }) => {
  // state: idle | results
  const t = THEMES[theme];
  return (
    <div style={{ background: t.bg, minHeight: '100%', fontFamily: '"PingFang SC", system-ui', color: t.text }}>
      {/* 搜索栏 */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px 10px 8px',
        borderBottom: `1px solid ${t.border}`,
      }}>
        <button style={{
          width: 32, height: 32, border: 'none', background: 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: t.text,
        }}>
          <Icon name="back" size={22} />
        </button>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 14px', borderRadius: 999,
          background: t.softBg,
        }}>
          <Icon name="search" size={16} color={t.muted} />
          <span style={{ fontSize: 14, color: state === 'results' ? t.text : t.muted, flex: 1 }}>
            {state === 'results' ? '剑神录' : '搜索书名、作者…'}
          </span>
          {state === 'results' && (
            <Icon name="close" size={16} color={t.muted} />
          )}
        </div>
        <span style={{ fontSize: 14, color: t.accent, fontWeight: 600 }}>搜索</span>
      </div>

      {state === 'idle' && (
        <div style={{ padding: '16px' }}>
          {/* 历史记录 */}
          <div style={{ marginBottom: 22 }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: 10,
            }}>
              <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: t.text }}>
                <Icon name="history" size={14} stroke={2} /> 搜索历史
              </h4>
              <span style={{ color: t.muted, fontSize: 13 }}>清除</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {SEARCH_HISTORY.map(h => (
                <span key={h} style={{
                  padding: '6px 12px', borderRadius: 999,
                  background: t.softBg, fontSize: 13, color: t.sub,
                }}>{h}</span>
              ))}
            </div>
          </div>

          {/* 热门搜索榜 */}
          <div>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: 12,
            }}>
              <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: t.text, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icon name="flame_fill" size={15} color={t.accent} stroke={1.5} /> 热搜榜
              </h4>
              <span style={{ fontSize: 11, color: t.muted }}>每小时更新</span>
            </div>
            {HOT_SEARCH.map(item => (
              <div key={item.rank} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 0',
              }}>
                <span style={{
                  width: 22, fontSize: 15, fontWeight: 700,
                  color: item.rank <= 3 ? t.accent : t.muted,
                  fontFamily: '"DIN Alternate", "PingFang SC"',
                }}>{item.rank}</span>
                <span style={{ flex: 1, fontSize: 14, color: t.text }}>{item.q}</span>
                {item.tag && (
                  <span style={{
                    fontSize: 9, fontWeight: 700, padding: '2px 5px', borderRadius: 3,
                    background: item.tag === 'HOT' ? t.accent : (item.tag === '新' ? 'oklch(0.7 0.15 145)' : t.softBg),
                    color: item.tag ? '#fff' : t.muted, letterSpacing: 0.5,
                  }}>{item.tag}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {state === 'results' && (
        <div style={{ padding: '12px 14px' }}>
          <div style={{
            fontSize: 12, color: t.muted, marginBottom: 10,
          }}>共 8 个结果 · 按相关度</div>
          {BOOKS.slice(0, 5).map(b => {
            const match = b.title.includes('剑');
            return (
              <div key={b.id} style={{
                display: 'flex', gap: 12, padding: '10px 0',
                borderBottom: `1px solid ${t.border}`,
              }}>
                <BookCover book={b} w={58} h={78} radius={4} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>
                    {b.title.split('剑').map((p, i, arr) => (
                      <React.Fragment key={i}>
                        {p}
                        {i < arr.length - 1 && <span style={{ color: t.accent }}>剑</span>}
                      </React.Fragment>
                    ))}
                  </div>
                  <div style={{ fontSize: 11, color: t.sub, marginBottom: 4 }}>{b.author} · {b.category}</div>
                  <div style={{
                    fontSize: 11, color: t.sub, lineHeight: 1.5,
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}>{b.intro}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 6, alignItems: 'center' }}>
                    <Stars score={b.score} size={10} color={t.accent} />
                    <span style={{ fontSize: 10, color: t.muted }}>{b.words}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ──────────────────────────────────────────────────────
// 书籍详情页
// ──────────────────────────────────────────────────────
const DetailScreen = ({ theme = 'tomato', bookId = 'b1', inShelf = false, downloaded = false }) => {
  const t = THEMES[theme];
  const b = BOOKS.find(x => x.id === bookId);
  const chapters = genChapterList(b).slice(0, 4);
  return (
    <div style={{ background: t.bg, minHeight: '100%', height: '100%', fontFamily: '"PingFang SC", system-ui', color: t.text, display: 'flex', flexDirection: 'column' }}>
      {/* 顶部栏 */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 14px', flexShrink: 0,
      }}>
        <Icon name="back" size={22} color={t.text} />
        <div style={{ display: 'flex', gap: 14 }}>
          <Icon name="search" size={20} color={t.text} />
          <Icon name="more" size={20} color={t.text} />
        </div>
      </div>

      {/* 书籍信息 */}
      <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
      <div style={{ padding: '8px 16px 16px', display: 'flex', gap: 14 }}>
        <BookCover book={b} w={104} h={142} radius={6} />
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.25, marginBottom: 6 }}>{b.title}</div>
            <div style={{ fontSize: 12, color: t.sub, marginBottom: 8 }}>{b.author} 著</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
              {b.tags.slice(0, 3).map(tag => <Chip key={tag} accent={t.accent}>{tag}</Chip>)}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 11, color: t.muted }}>
            <span><span style={{ fontSize: 14, fontWeight: 700, color: t.accent }}>{b.score}</span> 评分</span>
            <span><span style={{ fontSize: 14, fontWeight: 700, color: t.text }}>{b.chapters}</span> 章</span>
            <span><span style={{ fontSize: 14, fontWeight: 700, color: t.text }}>{b.words.replace('字', '')}</span></span>
          </div>
        </div>
      </div>

      {/* 状态栏 */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        margin: '0 16px', padding: '10px 12px', borderRadius: 10,
        background: t.softBg, fontSize: 12, color: t.sub,
      }}>
        <span style={{
          width: 7, height: 7, borderRadius: '50%',
          background: b.status === '连载中' ? 'oklch(0.65 0.15 145)' : t.muted,
        }} />
        <span>{b.status}</span>
        <span style={{ color: t.border }}>|</span>
        <span style={{ flex: 1, color: t.text }}>{b.lastChapter || '最新章节'}</span>
        <span>{b.updated}</span>
      </div>

      {/* 简介 */}
      <div style={{ padding: '20px 16px 14px' }}>
        <h4 style={{ margin: '0 0 8px', fontSize: 14, fontWeight: 700, color: t.text }}>简介</h4>
        <div style={{ fontSize: 13, color: t.sub, lineHeight: 1.7 }}>{b.intro}</div>
      </div>

      {/* 目录入口 */}
      <div style={{
        display: 'flex', alignItems: 'center',
        margin: '0 16px', padding: '14px 0',
        borderTop: `1px solid ${t.border}`,
        borderBottom: `1px solid ${t.border}`,
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>目录</div>
          <div style={{ fontSize: 11, color: t.muted }}>共 {b.chapters} 章 · {b.updated}更新</div>
        </div>
        <Icon name="chevron_right" size={18} color={t.muted} />
      </div>

      {/* 最新章节 */}
      <div style={{ padding: '12px 16px 8px' }}>
        {chapters.slice(0, 3).map(c => (
          <div key={c.idx} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 0', fontSize: 13, color: t.text,
          }}>
            <span>{c.title}</span>
            {!c.free && <span style={{ fontSize: 10, color: t.accent, padding: '1px 6px', border: `1px solid ${t.accent}`, borderRadius: 3 }}>VIP</span>}
          </div>
        ))}
      </div>

      {/* 相关推荐 */}
      <div style={{ padding: '14px 16px' }}>
        <h4 style={{ margin: '0 0 10px', fontSize: 14, fontWeight: 700, color: t.text }}>读过此书的人也在读</h4>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {BOOKS.filter(x => x.id !== b.id).slice(0, 4).map(rb => (
            <div key={rb.id} style={{ flexShrink: 0, width: 70 }}>
              <BookCover book={rb} w={70} h={94} radius={4} />
              <div style={{
                fontSize: 11, color: t.text, marginTop: 6,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              }}>{rb.title}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 12 }} />
      </div>

      {/* 底部固定按钮 — 图标 icon-action + 主按钮 */}
      <div style={{
        flexShrink: 0,
        padding: '10px 14px 14px',
        background: t.bg, borderTop: `1px solid ${t.border}`,
        display: 'flex', gap: 6, alignItems: 'stretch',
      }}>
        {/* 加书架 */}
        <button style={{
          flex: '0 0 60px', height: 44,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 2,
          background: 'none', border: 'none', cursor: 'pointer',
          color: inShelf ? t.accent : t.sub,
          fontFamily: 'inherit',
        }}>
          <Icon
            name={inShelf ? 'check' : 'plus'}
            size={18}
            stroke={2.2}
            color={inShelf ? t.accent : t.sub}
          />
          <span style={{ fontSize: 10 }}>{inShelf ? '已加入' : '加书架'}</span>
        </button>

        {/* 下载 */}
        <button style={{
          flex: '0 0 60px', height: 44,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 2,
          background: 'none', border: 'none', cursor: 'pointer',
          color: downloaded ? t.accent : t.sub,
          fontFamily: 'inherit',
        }}>
          {downloaded ? (
            <div style={{
              width: 18, height: 18, borderRadius: '50%',
              background: t.accent, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name="check" size={11} color="#fff" stroke={3} />
            </div>
          ) : (
            <Icon name="download" size={18} stroke={2.2} color={t.sub} />
          )}
          <span style={{ fontSize: 10 }}>{downloaded ? '已下载' : '下载'}</span>
        </button>

        <div style={{ flex: 1, display: 'flex', gap: 8 }}>
          <PrimaryBtn full accent={t.accent} size="md">开始阅读</PrimaryBtn>
        </div>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────
// 阅读页
// ──────────────────────────────────────────────────────
const ReaderScreen = ({ theme = 'tomato', mode = 'paper', showSettings = false, showToc = false }) => {
  const t = THEMES[theme];
  // 阅读底色:paper / dark / eye
  const readerBg = mode === 'dark' ? '#1c1c1c' : (mode === 'eye' ? '#CCE8CF' : '#FBF6E8');
  const readerText = mode === 'dark' ? '#A89F8C' : '#3D3530';
  const readerSub = mode === 'dark' ? '#666' : '#998877';

  const ch = SAMPLE_CHAPTER;
  return (
    <div style={{ background: readerBg, minHeight: '100%', position: 'relative', fontFamily: '"PingFang SC", system-ui' }}>
      {/* 顶栏 */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 16px 10px',
        color: readerSub, fontSize: 12,
      }}>
        <span>{ch.bookTitle}</span>
        <Icon name="more" size={18} color={readerSub} />
      </div>

      {/* 章节标题 */}
      <div style={{ padding: '20px 22px 12px' }}>
        <div style={{
          fontFamily: '"Songti SC", serif',
          fontSize: 22, fontWeight: 700, color: readerText,
          letterSpacing: 1, lineHeight: 1.4,
        }}>{ch.title}</div>
      </div>

      {/* 正文 */}
      <div style={{
        padding: '8px 22px 16px',
        fontFamily: '"Songti SC", "Source Han Serif", serif',
        fontSize: 17, lineHeight: 1.95, color: readerText,
        letterSpacing: 0.5,
      }}>
        {ch.paragraphs.slice(0, showSettings ? 4 : 8).map((p, i) => (
          <p key={i} style={{ margin: '0 0 14px', textIndent: '2em' }}>{p}</p>
        ))}
      </div>

      {/* 章节导航 */}
      {!showSettings && !showToc && (
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '20px 22px 12px', fontSize: 13, color: readerSub,
        }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Icon name="arrow_left" size={14} color={readerSub} /> 上一章
          </span>
          <span>{ch.chapterIndex}/{ch.totalChapters}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            下一章 <Icon name="arrow_right" size={14} color={readerSub} />
          </span>
        </div>
      )}

      {/* 底部状态栏 */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '8px 16px 12px',
        fontSize: 11, color: readerSub,
      }}>
        <span>{ch.pageInfo}</span>
        <span>34% · 9:41</span>
      </div>

      {/* 设置面板 (覆盖层) */}
      {showSettings && (
        <ReaderSettings theme={theme} mode={mode} />
      )}

      {/* 章节目录侧滑 */}
      {showToc && (
        <ReaderTOC theme={theme} />
      )}
    </div>
  );
};

// 阅读设置面板
const ReaderSettings = ({ theme = 'tomato', mode = 'paper' }) => {
  const t = THEMES[theme];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: '#fff', borderTopLeftRadius: 16, borderTopRightRadius: 16,
      boxShadow: '0 -4px 20px rgba(0,0,0,0.12)',
      padding: '14px 16px 18px',
      fontFamily: '"PingFang SC", system-ui',
    }}>
      {/* 顶部进度条 */}
      <div style={{ marginBottom: 14 }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontSize: 11, color: t.muted, marginBottom: 6,
        }}>
          <span>第 423 章</span>
          <span>34%</span>
        </div>
        <ProgressBar pct={0.34} accent={t.accent} height={3} />
      </div>

      {/* 章节切换 */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 16, fontSize: 13,
      }}>
        <span style={{ color: t.text }}>‹ 上一章</span>
        <span style={{ color: t.muted }}>—— 拖动调节 ——</span>
        <span style={{ color: t.text }}>下一章 ›</span>
      </div>

      {/* 主题模式 */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 11, color: t.muted, marginBottom: 8 }}>背景</div>
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { id: 'paper', label: '纸黄', color: '#FBF6E8' },
            { id: 'eye', label: '护眼', color: '#CCE8CF' },
            { id: 'white', label: '白色', color: '#fff' },
            { id: 'gray', label: '灰', color: '#E8E5E0' },
            { id: 'dark', label: '夜间', color: '#1c1c1c' },
          ].map(m => (
            <div key={m.id} style={{
              width: 36, height: 36, borderRadius: '50%',
              background: m.color, border: `2px solid ${m.id === mode ? t.accent : t.border}`,
              boxShadow: m.id === mode ? `0 0 0 1px ${t.accent}` : 'none',
            }} />
          ))}
        </div>
      </div>

      {/* 字号 */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        marginBottom: 12,
      }}>
        <span style={{ fontSize: 11, color: t.muted, width: 28 }}>字号</span>
        <button style={{
          width: 36, height: 36, borderRadius: 8, border: 'none',
          background: t.softBg, fontSize: 14, color: t.text,
        }}>A-</button>
        <div style={{
          flex: 1, height: 36, borderRadius: 8,
          background: t.softBg, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, color: t.text, fontWeight: 600,
        }}>17</div>
        <button style={{
          width: 36, height: 36, borderRadius: 8, border: 'none',
          background: t.softBg, fontSize: 18, color: t.text,
        }}>A+</button>
      </div>

      {/* 行距 */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        marginBottom: 14,
      }}>
        <span style={{ fontSize: 11, color: t.muted, width: 28 }}>行距</span>
        {['紧凑', '标准', '舒适', '宽松'].map((l, i) => (
          <div key={l} style={{
            flex: 1, height: 32, borderRadius: 6,
            background: i === 2 ? t.accent : t.softBg,
            color: i === 2 ? '#fff' : t.text,
            fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: i === 2 ? 600 : 400,
          }}>{l}</div>
        ))}
      </div>

      {/* 底部 4 个功能 */}
      <div style={{
        display: 'flex', justifyContent: 'space-around',
        paddingTop: 10, borderTop: `1px solid ${t.border}`,
      }}>
        {[
          { icon: 'list', label: '目录' },
          { icon: 'moon', label: '夜间' },
          { icon: 'settings', label: '设置' },
        ].map(b => (
          <div key={b.label} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: t.text,
          }}>
            <Icon name={b.icon} size={20} />
            <span style={{ fontSize: 11, color: t.sub }}>{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 章节目录侧滑
const ReaderTOC = ({ theme = 'tomato' }) => {
  const t = THEMES[theme];

  // 当前章节假设在 423,展示前后共 12 章(从 1248 章中采样)
  const samples = [
    '初入江湖', '剑出九霄', '风云再起', '故人归', '血染长安', '天机变',
    '凡人之心', '万古之尘', '神帝降临', '红衣未老', '剑指苍穹', '与子同袍',
    '北境烽烟', '青锋问世', '九重天阙', '雪夜归人', '杀机四伏', '春风十里',
  ];
  const chapters = Array.from({ length: 12 }, (_, i) => {
    const idx = 418 + i;
    return {
      idx,
      title: `第 ${idx} 章 ${samples[idx % samples.length]}`,
      free: false,
      isCurrent: idx === 423,
    };
  });

  return (
    <div style={{
      position: 'absolute', top: 0, bottom: 0, left: 0,
      width: '78%', background: '#fff',
      boxShadow: '6px 0 20px rgba(0,0,0,0.15)',
      fontFamily: '"PingFang SC", system-ui',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ padding: '50px 16px 12px', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: t.text }}>九霄剑神录</div>
        <div style={{ fontSize: 11, color: t.muted, marginTop: 4 }}>共 1248 章 · 连载中</div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 0' }}>
        {chapters.map(c => (
          <div key={c.idx} style={{
            padding: '11px 16px', fontSize: 13,
            color: c.isCurrent ? t.accent : t.text,
            fontWeight: c.isCurrent ? 600 : 400,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            borderLeft: c.isCurrent ? `2px solid ${t.accent}` : '2px solid transparent',
          }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {c.title}
            </span>
            {c.isCurrent && <span style={{ fontSize: 10, color: t.accent, flexShrink: 0, marginLeft: 8 }}>● 当前</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────
// 用户面板 (头像点开)
// ──────────────────────────────────────────────────────
const UserPanel = ({ theme = 'tomato' }) => {
  const t = THEMES[theme];
  return (
    <div style={{ background: t.bg, minHeight: '100%', fontFamily: '"PingFang SC", system-ui', color: t.text }}>
      {/* 顶部 */}
      <div style={{
        background: t.accent, padding: '50px 18px 28px',
        display: 'flex', gap: 14, alignItems: 'center',
      }}>
        <Avatar size={58} name="林" accent="#fff" />
        <div style={{ color: '#fff' }}>
          <div style={{ fontSize: 17, fontWeight: 700 }}>林尘</div>
          <div style={{ fontSize: 11, opacity: 0.9, marginTop: 2 }}>读龄 3 年 · 本月阅读 27 小时</div>
        </div>
      </div>

      {/* 数据 */}
      <div style={{
        margin: '-16px 16px 0', background: '#fff', borderRadius: 12,
        padding: '14px 12px', display: 'flex',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      }}>
        {[
          { n: '24', l: '书架' },
          { n: '186', l: '已读' },
          { n: '49', l: '收藏' },
        ].map(s => (
          <div key={s.l} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: t.text }}>{s.n}</div>
            <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* 我的书架 */}
      <div style={{ padding: '20px 16px 12px' }}>
        <div style={{
          display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
          marginBottom: 12,
        }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>我的书架</h3>
          <span style={{ fontSize: 12, color: t.muted }}>查看全部 ›</span>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12,
        }}>
          {BOOKS.slice(0, 6).map(b => (
            <div key={b.id} style={{ position: 'relative' }}>
              <BookCover book={b} w={'100%'} h={130} radius={4} />
              <div style={{
                fontSize: 11, color: t.text, marginTop: 6,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                fontWeight: 500,
              }}>{b.title}</div>
              {b.progress > 0 && (
                <div style={{ marginTop: 4 }}>
                  <ProgressBar pct={b.progress} accent={t.accent} height={2} bg={t.softBg} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 设置项 */}
      <div style={{ padding: '8px 16px 16px' }}>
        {[
          { icon: 'history', l: '阅读历史' },
          { icon: 'download', l: '我的下载' },
          { icon: 'bell', l: '消息通知', badge: '3' },
          { icon: 'settings', l: '设置' },
        ].map((it, i, arr) => (
          <div key={it.l} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '14px 0',
            borderBottom: i < arr.length - 1 ? `1px solid ${t.border}` : 'none',
          }}>
            <Icon name={it.icon} size={18} color={t.sub} stroke={1.7} />
            <span style={{ flex: 1, fontSize: 14 }}>{it.l}</span>
            {it.badge && (
              <span style={{
                padding: '1px 6px', borderRadius: 999,
                background: t.accent, color: '#fff', fontSize: 10, fontWeight: 700,
              }}>{it.badge}</span>
            )}
            <Icon name="chevron_right" size={16} color={t.muted} />
          </div>
        ))}
      </div>
    </div>
  );
};

Object.assign(window, {
  THEMES, HomeScreen, SearchScreen, DetailScreen, ReaderScreen, UserPanel,
});
