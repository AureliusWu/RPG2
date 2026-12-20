# 七路夜行 · 把终点站开回来

[打开网页 DEMO](https://aureliuswu.github.io/RPG2/) · [全路线剧本](out/七路夜行-全路线剧本.md) · [下载离线版](https://github.com/AureliusWu/RPG2/raw/refs/heads/main/out/七路夜行-离线试玩版.html)

> “站牌还在。我就抱着它。”  
> “你能看见附近有什么？”  
> “嗯……一架飞机。往下看才能看见。”

你是七路夜班电车的车长。一头鲸把终点站驮上了天。六站之内，找来帮手，拆下怪物的零件装上车，把整座车站开回来。

![七路夜行标题画面](screenshots/home.webp)

## 第一趟

1. 点击「检票上车」，选退役勇者乔夏。首趟从江灯渡口发车。
2. 将第二排向左拨一格，点相连的红票。确认预览后点「打出」，第一手可以打出 30 点伤害。
3. 每回合出手前都能试移一排。红票进攻，蓝票防守，黄票蓄电。留意敌人下一手的预告。
4. 选伙伴，拆零件，也可以牺牲奖励维修电车。通关一次后可以换线路和开启暴雨难度。

![六张红票的伤害预览](screenshots/preview.webp)

游戏支持横竖屏。进度、图鉴和可选反馈保存在当前浏览器本地。网页版和下载的离线版各自保存进度。无账号、收费或数据回传。广播是文字剧情。

## 文件索引

| 内容 | 位置 |
| --- | --- |
| 2.0 试玩版 | [单文件 HTML](out/七路夜行-离线试玩版.html) · [源码和测试原包](out/七路夜行-源码与测试.zip) |
| 三条线路与六个结局 | [图文剧本 PDF](out/七路夜行-全路线剧本.pdf) · [可编辑 Markdown](out/七路夜行-全路线剧本.md) |
| 开发资料 | [程序](src/) · [原画](art/) · [画面预览](screenshots/) · [测试](check/) · [构建说明](DEVELOPMENT.md) |
| 1.0 存档 | [《魔王，往里挪挪》的脚本、互动剧本和首站试测](archive/v1/) |

## 更新网页

使用 Node.js 24，在仓库根目录按顺序运行以下命令。

```sh
node build.cjs
node check/verify.cjs
node scripts/build-site.cjs
python3 -m http.server 8070 --bind 127.0.0.1 --directory dist
```

打开 [本地试玩](http://127.0.0.1:8070/)。通常只需要改动 src 里的源文件。更换美术时，安装 sharp 后运行 `node scripts/art.cjs` 并提交更新后的 site/assets。原始 PNG 仍用于生成离线版。

[自动部署](https://github.com/AureliusWu/RPG2/actions/workflows/pages.yml) 会在 main 更新时重建游戏，检查六个结局、存档和交互，再将 dist 中的首页和三张 WebP 发布到 GitHub Pages。out 目录保留可下载的交付文件。规则模拟与试卖计划见剧本末两页，模拟数据未包含真实玩家。
