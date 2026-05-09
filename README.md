# S1 合同审查互动课件 Demo

这是“华政学生合同审查训练课”S1 的网页互动 Demo。

## 文件说明

- `index.html`：页面入口。
- `styles.css`：页面样式。
- `app.js`：互动逻辑。
- `netlify.toml`：Netlify 静态站点配置。

## 本地预览

在本目录运行：

```bash
python3 -m http.server 8080
```

然后打开：

```text
http://127.0.0.1:8080/
```

## 部署方式

推荐使用 GitHub + Netlify：

1. 新建一个 GitHub 仓库。
2. 上传本目录全部文件。
3. 在 Netlify 里选择 “Add new site”。
4. 选择从 GitHub 导入该仓库。
5. Build command 留空。
6. Publish directory 填 `.`。
7. 部署完成后，Netlify 会生成一个固定网页链接。

后续修改文件并同步到 GitHub 后，Netlify 会自动重新部署。
