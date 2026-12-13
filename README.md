# ai-proxy-rules

精选、持续维护的 **AI 代理分流规则集（Clash / Mihomo / Clash Verge Rev / Mihomo Party / Sing-box）**，完整覆盖 **ChatGPT / OpenAI / Sora / Codex、Claude / Claude Code、Google Gemini / AI Studio / NotebookLM、Cursor / Windsurf / GitHub Copilot、Perplexity 与 Grok**。

> 解决 AI 平台最常见的三大痛点：**① 香港/受限地区自动误连报错；② 自动测速（url-test）乱跳国家导致 Claude 封号或 ChatGPT 降智；③ 静态资源与 API 子域名漏分流导致半直连半代理被 Cloudflare 拦截。**

---

## 规则清单

| 规则文件 | 格式 | 覆盖范围 | Raw 订阅地址 |
| :--- | :--- | :--- | :--- |
| `rules/clash/ai-all.yaml` | Clash / Mihomo (`classical`) | **全合集**（OpenAI + Claude + Gemini + Cursor/IDE + Perplexity/Grok） | `https://raw.githubusercontent.com/finalSddd/ai-proxy-rules/main/rules/clash/ai-all.yaml` |
| `rules/clash/openai.yaml` | Clash / Mihomo (`classical`) | ChatGPT、OpenAI API、Sora、Codex、Auth0/静态资源 | `https://raw.githubusercontent.com/finalSddd/ai-proxy-rules/main/rules/clash/openai.yaml` |
| `rules/clash/claude.yaml` | Clash / Mihomo (`classical`) | Claude 网页、Claude Desktop 进程、Claude Code、Anthropic API | `https://raw.githubusercontent.com/finalSddd/ai-proxy-rules/main/rules/clash/claude.yaml` |
| `rules/clash/gemini.yaml` | Clash / Mihomo (`classical`) | Gemini、Google AI Studio、DeepMind、NotebookLM、Antigravity | `https://raw.githubusercontent.com/finalSddd/ai-proxy-rules/main/rules/clash/gemini.yaml` |
| `rules/clash/cursor-ide.yaml` | Clash / Mihomo (`classical`) | Cursor、Windsurf/Codeium、GitHub Copilot、Perplexity、xAI Grok | `https://raw.githubusercontent.com/finalSddd/ai-proxy-rules/main/rules/clash/cursor-ide.yaml` |
| `rules/sing-box/ai-all.json` | Sing-box (`rule-set v2`) | 全合集 JSON 源码（可直接用 `sing-box rule-set compile` 编译为 `.srs`） | `https://raw.githubusercontent.com/finalSddd/ai-proxy-rules/main/rules/sing-box/ai-all.json` |

---

## 快速上手

### 1. Clash / Mihomo / Clash Verge Rev（YAML `rule-providers`）

直接参考 [`examples/mihomo-ai-override.yaml`](examples/mihomo-ai-override.yaml)，在配置中添加：

```yaml
proxy-groups:
  - name: AI-Fixed
    type: select
    include-all: true
    exclude-filter: "(?i)港|HK|Hong|澳|MO|Macau|俄|RU|剩余|到期|官网"

rule-providers:
  ai-all:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/finalSddd/ai-proxy-rules/main/rules/clash/ai-all.yaml"
    path: ./ruleset/ai-all.yaml
    interval: 86400

rules:
  - RULE-SET,ai-all,AI-Fixed
```

> **防封关键提示**：`AI-Fixed` 必须使用 `type: select` 并**手动固定单一美国/日本/新加坡纯净节点**，切勿绑定 `url-test` 或 `load-balance`，否则短时间内跨国跳 IP 极易触发风控。

### 2. Mihomo Party / Clash Verge Rev（一键 JS 覆写脚本）

如果你不想每次更新订阅都被覆盖规则，直接导入 [`examples/mihomo-party-override.js`](examples/mihomo-party-override.js) 作为全局覆写脚本，即可自动创建 `AI-Fixed` 分组（自动排除香港/俄罗斯等禁区节点）并置顶 `RULE-SET,ai-all,AI-Fixed`。

### 3. 链式代理：前置中转 + 纯净静态住宅 IP 落地（高风控防封）

如果普通机场共享机房 IP 在 Claude / ChatGPT 上频繁触发风控，可直接参考 [`examples/mihomo-dialer-proxy-residential-ai.yaml`](examples/mihomo-dialer-proxy-residential-ai.yaml)，通过 Mihomo 的 `dialer-proxy` 将 `ai-all.yaml` 规则流量经由低丢包前置专线转发至静态住宅 SOCKS5 出口。

### 4. Sing-box 编译为 `.srs`

```bash
sing-box rule-set compile --output ai-all.srs rules/sing-box/ai-all.json
```

---

## 配套实战教程与分层排错参考

配置完规则后如果仍遇到 `Access Denied (1020)`、地区不支持、ChatGPT 降智或终端不走代理，通常是 **DNS 泄露、未开 TUN 或出口 IP 欺诈分过高** 导致的，可对照以下实测资料排查：

- **ChatGPT 无法连接 / 降智 / WebSocket 443 排错**：[ChatGPT 无法建立连接与连通性分层排查指南](https://xianlulab.com/platforms/chatgpt)
- **Claude 封号与地区不支持排查**：[Claude App Unavailable in Region 与纯净 IP 防风控指南](https://xianlulab.com/platforms/claude)
- **Gemini 地区不支持 / 日本节点送中 / 图片上传报错**：[Google Gemini 地区限制与多模态上传排错手册](https://xianlulab.com/platforms/gemini)
- **链式代理前置 + 住宅 IP 落地实操**：[Clash Verge Rev / FlClash / 小火箭 dialer-proxy 链式代理配置指南](https://xianlulab.com/proxies/dialer-proxy-residential-ip)
- **English Troubleshooting Guides**：[Fix Clash Verge Rev & FlClash TUN Mode No Internet (dns-hijack & strict-route)](https://xianlulab.com/en/clash-verge-rev-tun-mode-no-internet-dns-fix) | [Mihomo dialer-proxy Chained Residential SOCKS5 Guide](https://xianlulab.com/en/mihomo-clash-verge-dialer-proxy-residential-socks5)
- **全平台代理客户端官方下载**：[2026 Clash Verge Rev / FlClash / ClashFX / 小火箭 / V2Box 官方下载目录](https://xianlulab.com/clients)
- **Cursor / Gemini 地区限制与规则实战**：[Cursor / Gemini 地区限制解决：Clash AI 分流规则实战](https://jichangce.com/cursor-gemini-ai-proxy-rules-guide/)
- **终端 CLI 工具走代理**：[Claude Code 与 Codex 终端代理配置指南](https://jichangce.com/claude-code-codex-cli-proxy-guide/)
- **订阅清洗与格式转换**：[纯前端零隐私上传订阅转换与规则清洗工具](https://jichangce.com/tools/)（浏览器本地运算，不上传节点 Token）
- **AI 纯净出口与家宽节点参考**：[2026 AI 专用机场推荐与防封实测（ChatGPT / Claude / Gemini）](https://jichangce.com/ai-proxy-services-chatgpt-claude-2026/)

---

## 欢迎贡献（PR）

如发现某款 AI 工具新增了鉴权/API 子域名或桌面端进程名，欢迎直接提交 Pull Request，GitHub Actions 会自动校验 YAML 与 Sing-box JSON 语法。

## License

[MIT](LICENSE)
