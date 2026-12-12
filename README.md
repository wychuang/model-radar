# Model Radar · 全球大模型雷达

[打开雷达](https://wychuang.github.io/model-radar/) · [大模型斩杀线](https://wychuang.github.io/model-radar/#value-frontier) · [五维选型](https://wychuang.github.io/model-radar/#profile) · [发布动态](https://wychuang.github.io/model-radar/#next)

Model Radar is a static, dependency-free dashboard for comparing model releases, benchmarks and API output prices. Each point links to its underlying evidence.

打开首页，越靠上的模型发布越近，越靠右的模型在所选指标上表现越好。切到「输出价格」时，越靠右越便宜。左边的 `NO SIGNAL` 收纳缺少这项测量的型号。点厂商标记或排名行看详情，重叠的点可以连续点选，完整型号也可以在全部排名里找。

**2026 年 12 月 13 日**核对了 14 家厂商、31 款模型。28 款同时有可比的智力分数和输出价格，其中 7 款在性价比前沿。其余 3 款保留缺口。每日定时任务检查来源页面，模型和评测仍需人工核对。

## 先试两个例子

- [每百万输出 tokens 最多 5 美元，AA 智力至少 50 分](https://wychuang.github.io/model-radar/?budget=5&min=50&model=openai-gpt-6-1-terra&skin=ocean#value-frontier)。这批模型中仅 GPT-6.1 Terra 符合条件，51.39 分。调高预算后，看看哪些点会亮起来。
- [看同价的 GPT-6.3 Astra 和 Claude Fable 5.2](https://wychuang.github.io/model-radar/?model=openai-gpt-6-3-astra#value-frontier)。两者每百万输出 tokens 都是 40 美元，后者的 AA 智力高 0.74 分。小分差未必能在真实任务中感受到。

当另一款模型价格更低且分数不低，或者同价但分数更高，当前型号就被「斩杀」。散点图的横轴采用 `log(1 + 输出价格)`，实际筛选按原始价格计算。输入、缓存、工具调用、思考长度和长上下文加价都会影响总账单。

## 选视图

- 三套皮肤共用一套数据和布局。[夜航绿](https://wychuang.github.io/model-radar/?skin=lime) · [深海蓝](https://wychuang.github.io/model-radar/?skin=ocean) · [琥珀橙](https://wychuang.github.io/model-radar/?skin=amber)。手选皮肤会保存在浏览器里，分享链接可以指定皮肤。
- [研究桌面](https://wychuang.github.io/model-radar/v2.html) 和 [经典榜单](https://wychuang.github.io/model-radar/classic.html) 继续提供表格式阅读。原来的 `radar.html` 链接会带着参数和锚点跳回首页。
- 七个指标包括 [AA 智力 v5.0.2](https://artificialanalysis.ai/models)、[Arena 人类偏好](https://arena.ai/leaderboard/chat/text)、生成速度、FrontierCode-AA 2.0、Terminal-Bench 4.1、输出价格和上下文。专项成绩保留原始口径与日期。
- 五维选型提供综合、编程 Agent、高吞吐、性价比四种用途。展开「推荐怎么算？」能看到每项权重和最低证据覆盖要求。五维图遇到缺失值会断开。
- 地图和厂商图标均在本地加载，见[来源与许可](assets/credits.txt)。地图只作背景，点的位置由模型数据决定。

## Run / 运行

```powershell
npm start
```

Open <http://127.0.0.1:4174/>.

Open V2 at <http://127.0.0.1:4174/v2.html>.

Open the classic ranking at <http://127.0.0.1:4174/classic.html>.

Open the model kill line at <http://127.0.0.1:4174/#value-frontier>.

Requires Node.js 22 or later. No dependency installation is needed.

需要 Node.js 22 或更新版本，无需安装项目依赖。

## Refresh / 刷新

```powershell
npm run update
```

The refresh performs one serial pass over a fixed 58-page allowlist. It records
freshness, page hashes, failures, and watched terms. It has no login, cookies,
proxy, link crawling, endpoint discovery, bypass behavior, or retry loop.

刷新任务每天串行检查固定的 58 个公开页面，记录新鲜度、页面摘要、失败状态和观察词。任务不登录、不带 cookie、不使用代理、不扩展爬取链接、不探测接口、不绕过限制，也不进行循环重试。

Benchmark values stay curated because leaderboards use different harnesses,
variants, and update schedules. A source page change becomes a review signal;
it does not silently overwrite a score.

Benchmark 分数保留人工确认流程，因为各榜单的 harness、模型变体和更新时间并不统一。来源页面变化会形成复核信号，不会静默覆盖已有分数。

三个页面都展示评测记录的实际日期范围、最新记录距今多少天，以及来源检查成功/失败数。
“来源与变化”展示全部厂商与评测页面，失败项优先，并直接显示错误原因。

更新器保留 `lastSuccessAt`、`lastChangedAt` 和最近一次 `signalChange`（观察词新增/消失及日期）。
失败时保留最近成功的页面摘要和观察词。更换来源 URL 后重新建立基线，首次检查不报新增。
`changed` 仍然只表示本轮页面摘要发生变化；历史变化日期在后续内容不变时继续保留。
页面摘要可能受动态内容影响，观察词变化也需要人工核实。历史记录从新版检查器运行后逐步积累。

### GitHub automation

```text
.github/workflows/model-radar.yml  # daily source check and snapshot commit
main / repository root             # GitHub Pages branch deployment
```

GitHub Pages serves the repository root directly from `main`. This keeps the
static deployment independent from the daily source-check workflow.

GitHub Pages 直接发布 `main` 根目录，静态页面部署与每日来源检查互不依赖。

## Verify / 验证

```powershell
npm test
.\scripts\check.ps1
```

## Reading Scores / 读分规则

| Label | Meaning / 含义 |
| --- | --- |
| `INDEPENDENT` | Value taken from the named independent leaderboard. / 独立榜单分值。 |
| `VENDOR` | Vendor-reported result; benchmark and harness version still matter. / 厂商自报结果，仍需核对 benchmark 与 harness 版本。 |
| `PRELIM` | Preliminary leaderboard row. / 尚未稳定的榜单条目。 |
| `LIST` | Public list price or advertised context. / 公开标价或标称上下文。 |
| `N/A / 榜单未确认` | The checked leaderboard has no exact model/version row. / 已核对榜单没有完全同名、同版本条目。 |
| `N/A / 未公布同口径成绩` | No same-version benchmark and harness result was confirmed. / 未确认同版本、同 benchmark 与同 harness 成绩。 |
| `N/A / 公开价格未确认` | No directly comparable public API output price was confirmed. / 未确认可直接比较的公开 API 输出价格。 |

Release timing uses `days since latest release / average historical interval`.
`1.0` means the elapsed time has reached that provider's historical average.
It is an attention hint; it carries no launch probability and no official countdown.

历史发布节奏使用“距最近一次发布的天数 / 过去平均发布间隔”。`1.0` 表示已经走到
该企业过去的平均间隔附近。它只用于安排观察注意力，不代表发布概率或官方倒计时。
