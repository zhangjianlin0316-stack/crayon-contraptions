# 蜡笔机关

用蜡笔把缺掉的零件画出来，按下「开始」，看球一路滚到终点。这是一款可以在浏览器里直接玩的画线物理谜题：鼠标或手指画出的线条会变成刚体，受重力（以及每种蜡笔自己的规则）影响。

界面使用简体中文。在原作 10 个世界、100 关的基础上加了新世界：现在是 20 个世界、200 关、7 种蜡笔。后面的世界里有风扇、木箱、冰面、传送带、团聚、守护、重力、彩虹门，还有泡泡、蜂蜜、转轮、下雨和萤火虫。星级评分和提示都还在。

## 原作

本仓库在 [winchxyz/crayon-contraptions](https://github.com/winchxyz/crayon-contraptions)（MIT 许可证）的基础上改编，原作者为 **winchxyz**。可玩原版：<https://winchxyz.github.io/crayon-contraptions/>。

物理引擎使用 [Planck.js](https://github.com/piqnt/planck.js) 1.4.2（Box2D 的 JavaScript 移植），文件在 `vendor/planck-1.4.2.js`。手写字体 Cabin Sketch 与 Patrick Hand 以 SIL Open Font License 随仓库提供，见 `fonts/OFL.txt`。

本仓库保留原作 `LICENSE`。请在继续分发时保留该版权声明。

## 怎么玩

1. 在画纸上按住并拖动，画出一条线。
2. 按「开始！」。蓝色蜡笔停在原地（斜坡、桥），橙色会掉下来，绿色会弹，黄色往上飘，紫色绕钉子摆，红色沿笔画方向加速，黑色吸引钢球。
3. 球进目标就过关。用的蜡笔越少，星星越多（最多三颗）。
4. 「倒回」或「重来」可以再试。「选关」里能跳到任意一关。卡住时按「提示」。

手机上请横过来玩。画的时候页面不会跟着滚动。

## 在本地运行

不需要安装依赖，也不需要构建。在项目根目录启动任意静态文件服务器：

```bash
npx --yes serve .
```

然后打开终端里给出的地址（一般是 <http://localhost:3000>）。

也可以：

```bash
python3 -m http.server 8080
```

打开 <http://localhost:8080>。

直接双击 `index.html` 用浏览器打开也可以玩。用上面的静态服务器更稳妥，尤其是在手机上通过同一局域网访问时。

## 部署成静态网站

站点根目录就是仓库根目录，入口是 `index.html`。所有脚本、关卡、字体和物理引擎都在仓库里，不访问外部 CDN。

### GitHub Pages

1. 把仓库推到 GitHub。
2. 打开仓库的 Settings → Pages。
3. Source 选 Deploy from a branch，分支选 `main`，文件夹选 `/ (root)`。
4. 保存后等一分钟，站点会出现在 `https://<用户名>.github.io/<仓库名>/`。

仓库根目录有 `.nojekyll`，避免 GitHub Pages 忽略以点开头的文件。

### Vercel

1. 在 [Vercel](https://vercel.com) 里 Import 这个 Git 仓库。
2. Framework Preset 选 Other（不要选会执行构建的框架）。
3. Build Command 留空，Output Directory 留空或填 `.`。
4. Deploy。完成后会得到一个 `*.vercel.app` 地址。

Netlify、Cloudflare Pages 也一样：发布目录选仓库根目录，不要设置构建命令。

## 目录

| 路径 | 作用 |
| --- | --- |
| `index.html` | 页面和简体中文菜单 |
| `js/` | 游戏逻辑、200 关数据、画线与物理 |
| `vendor/planck-1.4.2.js` | 物理引擎 |
| `fonts/` | 界面字体 |
| `test/verify.js` | 用无头物理复验每一关的标准答案能过、空白画纸不能过 |

复验关卡（可选，大约需要一两分钟）：

```bash
node test/verify.js
```
