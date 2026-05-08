# 设计稿目录

本目录是「墨卷」小说 App 的视觉设计稿,用 React/JSX 写成。
**不参与 Vue 工程构建**,仅作为开发参考。

## 怎么看设计

在本地双击 `Mojuan.html`,浏览器里会渲染出完整的交互式设计画布,
包含 10 屏 × iOS/Android 两套设备框架,可平移、缩放、点击放大。

## 文件说明

| 文件 | 内容 | 对应 Vue 位置 |
|---|---|---|
| `screens/tokens.jsx` | 设计 token(颜色/字号/字族/间距) | `src/styles/tokens.css` |
| `screens/primitives.jsx` | BookCover 等基础件 | `src/components/` |
| `screens/auth.jsx` | 登录 / 注册 | `src/views/auth/` |
| `screens/bookstore.jsx` | 书城首页 | `src/views/store/Bookstore.vue` |
| `screens/category.jsx` | 分类 / 排行榜 | `src/views/store/Category.vue` |
| `screens/detail.jsx` | 书籍详情 | `src/views/book/Detail.vue` |
| `screens/reader.jsx` | 阅读页 + 设置浮层 | `src/views/reader/` |
| `screens/toc.jsx` | 目录 / 章节列表 | `src/views/book/Toc.vue` |
| `screens/bookshelf.jsx` | 书架 / 我的 | `src/views/me/Bookshelf.vue` |
| `screens/search.jsx` | 搜索 | `src/views/store/Search.vue` |

## 设计方向

**方向 A · 克制**:白底、极细分隔线、墨金 `#a37a3b` 作为唯一强调色、
思源宋体标题 + 苹方正文、底 Tab 导航。375×812 设计尺寸。
