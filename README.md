# 3+Notes · 0.10.2

广东 3+证书学习笔记。语文、英语收录应用文，数学收录指数与对数、三角函数、解三角形、向量、复数、解析几何、数列、双曲线和概率统计。

## 直接打开

用支持脚本的现代浏览器打开 docs/index.html 即可。文件内有公式、字形和图形，无 CDN 请求。某些聊天软件或 iOS 文件预览会禁止运行脚本，这时使用本地 HTTP 服务。

```sh
python3 -m http.server 8000 --directory docs
```

浏览器访问 http://localhost:8000 。同一可信局域网中的手机可访问电脑的局域网地址及端口 8000。禁用脚本时可看简化只读版。只在需要时开启，用 Ctrl+C 结束。文件和网站属于不同来源，收藏不会跨来源自动同步。

## 维护

用 Node.js 22 或更新版本和 npm。初次执行 npm ci。修改后执行 npm run build，生成 docs/index.html。项目采用结构化 JavaScript 内容模块与原生浏览器组件，构建阶段调用 KaTeX，并将 WOFF2 一并打包。在章节很少时，单文件便于离线传递，免去前端框架和运行时依赖。构建会重新打包静态文件，无需重写页面。章节增多后可按学科拆包。本站通过 GitHub Pages 从 main 分支的 docs 目录发布。

1. 在 content/catalog.json 找到学科，groups 的每个数组第一项为分类标题，其余为模块名。新增语文或英语时先填入相应分组。
2. 新建 content/你的章节名.mjs，参考下方模板。id 用唯一的英文、数字和短横线，subject 为 cn、math 或 en，module 需与目录完全一致。只有可信维护者可以提交可执行模块。内容字段使用受信任文本，不要直接粘贴外部 HTML。
3. sections 每一项对应一个目录项，顺序也用于收藏与链接。已有条目尽量只追加，重排前迁移旧索引。公式用 String.raw，普通中文段落无需转义 LaTeX。可选字段有 example 与 steps、warn、extra、table、quickTable。chart 支持 distance、compare、axes，仅供本章使用。新图在 ui/geometry.js 中添加独立绘制逻辑。不要给其他学科复用本章推导。
4. 构建后按 TESTS.md 复核并更新 CHANGELOG.md。测试中的章节数量与样例断言对应当前版本，扩展时一并维护。

```js
export default {
  id: "your-topic", subject: "math", module: "圆", title: "填写标题",
  code: "自定编号", intro: "说明要解决的问题", source: "资料来源与核验说明",
  sections: [{
    name: "知识点名", keys: "检索词", cue: "何时使用", formulas: [],
    note: "成立条件和符号", explain: "大白话解释",
    example: "教学例题", steps: ["提取已知", "代入验算"], warn: "易错原因"
  }]
}
```

## 文件

- content/ 为资料，ui/ 为界面、插画和互动几何，build.mjs 负责打包。
- tests/ 为重复运行的数学与浏览器检查，TESTS.md 记录结果与限制。
- DESIGN.md、AGENTS.md 和 CHANGELOG.md 分别记录界面规则、内容规范和版本变化。
- KaTeX 授权见 KATEX-LICENSE.txt。项目自身的开源许可证待维护者决定。

行内数学用美元符号包裹。例如在内容模块中写 `` example: String.raw`已知 $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$，求焦距。` ``。普通引号字符串里的反斜杠需要双写。执行 python tests/fractions.py 检查分式，需安装 Chromium 与 WebKit。

M16 总复习版包括 26 节、三种圆锥曲线对照、考前速记与题目识别路线。book.order 控制阅读顺序，数组下标作为永久链接 ID。添加新内容时追加后登记显示顺序，勿根据显示节号推断下标。运行 python tests/m16.py 和 WEBKIT=1 python tests/m16.py 检查两个新交互图及链接。

M12 数列见 content/sequences.mjs。每条 add 依次写星级、名称和分行内容。drill 引用数组下标，新增条目请保持旧下标稳定。运行 python tests/sequences.py 检查两种引擎下的章节、打卡与速查功能。

M13 概率统计由 content/probability.mjs 维护。每条按星级和标题、公式、中文解释、条件、题目、解题步骤、易错点分行。公式与步骤可用英文分号分隔。widget 指向 ui/probability.js 中的交互或示意图，cards 可独立指定默写答案。执行 node tests/math.mjs 和 python tests/m13.py 检查数学和交互。新增章节时只给最新一篇设置 latest。

M11 解析几何在 content/analytic.mjs 中维护。01–66 沿用手册序号，67–71 是补充，72–74 为对照、速查和记忆卡。正文采用分行记录，common 复用距离、面积等公式，refs 关联解法。aliases 把数学目录的各个子项指向同一篇笔记的不同段落。所有链接采用数组下标，请在文末追加，旧链接不要重排。运行 python tests/m11.py 测试图形、卡片及与 M16 的跳转。

## 英语写作

E01 应用文在 content/writing.mjs 中维护。每篇按空行分隔，样文正文独占一行，字数按空白分词，称呼、标题、落款单独存放。开头和错点用全角竖线分栏。ui/writing.mjs 用于脚本版和只读版。构建后执行 python tests/writing.py。

## 语文写作

C01 在 content/chinese.mjs 中维护。模板每行一段，@ 开头顶格，> 开头右对齐，其余首行缩进两字。与英语共用 ui/writing.mjs，独立保存自查状态。构建后运行 python tests/chinese.py。

## 三角函数与相关公式

content/trig.mjs 维护正文和速查表。章节索引从 0 开始，目录别名、链接及选式提示共用这些索引。构建后运行 node tests/trig.mjs 和 python tests/trig.py。

## 指数与对数

content/powers.mjs 维护题型、公式和参考范围。ui/powers.mjs 按同一坐标比例绘制指数与对数图像，脚本关闭时默认展示底数 2。执行 node tests/powers.mjs 和 python tests/powers.py。扩充章节时检查目录别名、速查和交叉引用。

## 看题选法与错题表

数学章节首次打开时显示「看题选法」。每条先读题目线索、条件和第一步，点开后看公式、图解与例题。选择「完整笔记」或「公式速查」后，浏览器按章节记住上次选项。禁用脚本时，简化版也能直接看到选法提示。

在 content/guides 中按章节 ID 新建同名 txt 文件。每行依次填「条目原名｜看到什么｜满足什么条件｜先做哪一步」，用全角竖线分隔，提示中用简明中文。双曲线可以用「条目原名｜@42」引用解析几何中下标为 42 的同一知识点。给已有提示文件的章节新增公式时，同步补上对应行。构建会检查标题、列数和遗漏项。

语文应用文的 layout 字段用于逐篇提示，标注由模板行首符号生成。点击「看格式」可核对每一段的位置。

错题表入口是 #mistakes。新站点没有预填记录。站点仅在用户点击保存后写入当前浏览器的 localStorage，键名为 3n:mistakes-v1。没有跨设备同步，清理网站数据会同时删除记录。请勿把个人错题或测试数据提交到仓库。运行 python tests/guide.py 可在独立的测试环境中检查选法、模式切换、错题增删及格式标注。


## 按知识点解释符号

M13 的 content/symbols/probability.mjs 按知识点标题存放符号、含义与读数表。条目字段 symbols 是「行内公式、中文解释」组成的数组。同一个字母在不同章节可能表示不同量，复用前核对当前语境。reading 可选，用二维数组显示对照表，单元格可写成「主内容、副说明」两项。ui/notation.mjs 同时用于交互版和无脚本版。

带有 widget 的互动示例可设置 labLabel，作为「看题选法」和「公式速查」下可展开的标题。直接定位该节时，示例会自动展开。keys 可补充题目里常见的输入写法。

改动后执行 npm run build、node tests/math.mjs、python tests/symbols.py、python tests/m13.py 和 python tests/fractions.py。浏览器检查使用 Python Playwright 的 Chromium 与 WebKit，可用 CHROME 指定 Chromium 可执行文件。
