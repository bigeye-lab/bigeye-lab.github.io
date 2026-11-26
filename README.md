# 清华大学大眼睛实验室 · BIGEYE Laboratory

这里是清华大学大眼睛实验室的中英文网站源码。网站介绍实验室成员与研究方向，收录学术论文、科研项目、新闻和历年活动照片。读者可以按年份、期刊或会议浏览论文，也可以通过站内搜索查找成员和研究成果。

## 本地预览

网站使用 HTML、CSS 和 JavaScript，无需安装前端依赖或运行构建命令。在仓库根目录启动静态服务器即可预览。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

在浏览器打开 `http://127.0.0.1:8000/`。各栏目支持直接访问，例如 `/#/people` 和 `/#/papers`。使用 GitHub Pages 部署时，可选取 `main` 分支的根目录作为发布源。

## 内容维护

| 文件或目录 | 用途 |
| --- | --- |
| `index.html` | 中英文网站的共用入口 |
| `data/people.js`、`data/alumni.js` | 导师、在读学生、实习生和校友名录 |
| `data/papers.js` | 论文题目、作者、发表时间、出版物、原文和项目链接 |
| `data/archive.js` | 科研项目和影像相册 |
| `data/settings.js` | 新闻、首页轮播数量、仓库链接和可选的访客统计接口 |
| `assets/` | 页面样式、交互脚本、标识、照片及论文配图 |

每条记录使用稳定的 `id`，成员和论文的直达链接依赖这个字段。更新内容时请保留已有记录的标识，并尽量同时补充中英文名称、简介和资料出处。

首页按日期展示最近五篇已录用的会议或期刊论文。新增论文时填写 `type`、`venue`、`date`、`authors` 和 `paper`。有独立项目主页时可填写 `page`。首页配图使用 `figure` 指向论文主图，并在 `figureSource` 中注明来源。预印本可在论文页通过筛选查看。

成员资料更新请使用适合公开展示的联系方式。历史学位信息保留来源，方便读者核对。网站的项目与相册也保留了实验室早期的公开记录。[实验室旧站](https://bigeye.au.tsinghua.edu.cn/index.html) · [清华大学学位论文服务系统](https://newetds.lib.tsinghua.edu.cn/)

## 可选的访客统计

`counter/` 提供基于 Cloudflare Workers 和 D1 的访客计数器。启用时，用 `schema.sql` 初始化数据库，将其绑定到 Worker 的 `DB`，并把 `SITE_ORIGIN` 设为网站的完整源地址。随后将 Worker 的 HTTPS 地址填入 `data/settings.js` 的 `visitorEndpoint`。

统计按保存在浏览器中的随机标识去重，数值代表浏览器访客的近似数量。接口留空时，网站其余功能照常运行。

## 反馈与更正

欢迎通过仓库 Issues 反馈页面问题、失效链接和书目更正。涉及个人联系方式的更新，请通过网站页脚的实验室邮箱联系。[提交反馈](https://github.com/bigeye-lab/bigeye-lab.github.io/issues)

