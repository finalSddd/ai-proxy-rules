// Mihomo Party / Clash Verge Rev 全局覆写脚本 (JavaScript)
// 作用：自动注入 AI-Fixed 手动锁定策略组 + ai-all 规则集，自动排除香港/俄罗斯等 AI 禁区节点

function main(config) {
  const excludeRegex = /港|HK|Hong|澳|MO|Macau|俄|RU|剩余|到期|流量|官网/i;
  const allProxies = (config.proxies || []).map((p) => p.name);
  const aiCandidates = allProxies.filter((name) => !excludeRegex.test(name));

  config["proxy-groups"] = config["proxy-groups"] || [];
  if (!config["proxy-groups"].some((g) => g.name === "AI-Fixed")) {
    config["proxy-groups"].unshift({
      name: "AI-Fixed",
      type: "select",
      proxies: aiCandidates.length ? aiCandidates : allProxies,
    });
  }

  config["rule-providers"] = config["rule-providers"] || {};
  config["rule-providers"]["ai-all"] = {
    type: "http",
    behavior: "classical",
    url: "https://raw.githubusercontent.com/finalSddd/ai-proxy-rules/main/rules/clash/ai-all.yaml",
    path: "./ruleset/ai-all.yaml",
    interval: 86400,
  };

  config.rules = config.rules || [];
  const ruleLine = "RULE-SET,ai-all,AI-Fixed";
  if (!config.rules.includes(ruleLine)) {
    config.rules.unshift(ruleLine);
  }

  return config;
}
