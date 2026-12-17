export const modelRadarSnapshot = {
  "schemaVersion": 2,
  "generatedAt": "2026-12-17T02:18:20.637Z",
  "refresh": {
    "cadence": "daily",
    "nextRunHint": "daily low-frequency source refresh; failures keep curated benchmark rows intact",
    "workflow": ".github/workflows/model-radar.yml"
  },
  "benchmarks": [
    {
      "id": "aa-index",
      "label": "Artificial Analysis Intelligence Index v5.0.2",
      "shortLabel": "AA v5.0.2",
      "displayLabel": "AA 智力",
      "direction": "higher",
      "format": "index",
      "min": 0,
      "max": 70,
      "sourceId": "benchmark-aa",
      "asOf": "2026-12-13",
      "description": "AA v5.0.2 汇总 9 项评测，覆盖推理、代码和专业工作。按型号注明思考档位，读取日期为 2026-12-13。",
      "version": "5.0.2",
      "dateBasis": "observed"
    },
    {
      "id": "arena-elo",
      "label": "Arena Text",
      "shortLabel": "ARENA",
      "displayLabel": "人类偏好",
      "direction": "higher",
      "format": "elo",
      "min": 1350,
      "max": 1550,
      "sourceId": "benchmark-arena",
      "asOf": "2026-11-22",
      "description": "Arena 文字对战的用户偏好分。采用 11 月 22 日榜单，部分分数来自 AI Rank 12 月 7 日的转载，保留榜单原始档位。"
    },
    {
      "id": "output-speed",
      "label": "Artificial Analysis output speed",
      "shortLabel": "OUTPUT T/S",
      "displayLabel": "生成速度",
      "direction": "higher",
      "format": "speed",
      "min": 0,
      "max": 400,
      "sourceId": "benchmark-aa",
      "asOf": "2026-12-13",
      "description": "AA 记录的每秒输出 tokens 数。表示开始生成后的速度，不包含等待首字的时间。",
      "dateBasis": "observed"
    },
    {
      "id": "frontier-code",
      "label": "FrontierCode-AA 2.0",
      "shortLabel": "FRONTIER",
      "displayLabel": "真实工程",
      "direction": "higher",
      "format": "percent",
      "min": 0,
      "max": 60,
      "sourceId": "benchmark-aa",
      "asOf": "2026-12-13",
      "dateBasis": "observed",
      "version": "2.0",
      "description": "在 132 个开源代码库任务中，AA 评估提交能否达到维护者愿意合并的标准。"
    },
    {
      "id": "terminalbench",
      "label": "Terminal-Bench 4.1 / AA harness",
      "shortLabel": "TERMINAL",
      "displayLabel": "终端 Agent",
      "direction": "higher",
      "format": "percent",
      "min": 0,
      "max": 80,
      "sourceId": "benchmark-aa",
      "asOf": "2026-12-13",
      "description": "使用 AA 统一工具环境，统计模型在 66 个终端任务中的成功率。",
      "version": "4.1",
      "dateBasis": "observed"
    },
    {
      "id": "output-price",
      "label": "API output price",
      "shortLabel": "OUTPUT $",
      "displayLabel": "输出价格",
      "direction": "lower",
      "format": "usd",
      "min": 0,
      "max": 50,
      "scale": "log",
      "sourceId": null,
      "derivedFrom": "outputPrice",
      "asOf": "2026-12-13",
      "description": "每百万输出 tokens 的美元价格。DeepSeek 取高峰价，限免与订阅不计入。输入、缓存和工具费用另计。"
    },
    {
      "id": "context-window",
      "label": "Advertised context window",
      "shortLabel": "CONTEXT",
      "displayLabel": "上下文",
      "direction": "higher",
      "format": "tokens",
      "min": 128000,
      "max": 1050000,
      "sourceId": null,
      "derivedFrom": "contextTokens",
      "asOf": "2026-12-13",
      "description": "各型号的上下文窗口，单位为 tokens。窗口大小不反映长文检索的准确率。"
    },
    {
      "id": "swebench-pro",
      "label": "SWE-Bench Pro",
      "shortLabel": "SWE PRO",
      "displayLabel": "真实工程",
      "direction": "higher",
      "format": "percent",
      "min": 40,
      "max": 85,
      "sourceId": "benchmark-swe",
      "asOf": "2026-07-09",
      "description": "厂商公布的代码库修复成绩，单独保留原始日期。",
      "radar": false
    },
    {
      "id": "agent-last-exam",
      "label": "Agents' Last Exam",
      "shortLabel": "ALE",
      "displayLabel": "长程 Agent",
      "direction": "higher",
      "format": "percent",
      "min": 0,
      "max": 60,
      "sourceId": "benchmark-ale",
      "asOf": "2026-07-09",
      "radar": false,
      "description": "厂商公布的长程专业工作流任务成绩。"
    },
    {
      "id": "aa-coding-agent",
      "label": "Artificial Analysis Coding Agent Index v2.1",
      "shortLabel": "AA CODING",
      "displayLabel": "编程 Agent 指数",
      "direction": "higher",
      "format": "index",
      "min": 0,
      "max": 70,
      "sourceId": "benchmark-aa-coding",
      "asOf": "2026-12-13",
      "radar": false,
      "description": "指定模型配合编程工具，在工程、终端与代码库问答三项任务上的综合表现。",
      "version": "2.1",
      "dateBasis": "observed"
    },
    {
      "id": "gdpval-aa-v2",
      "label": "GDPval-AA v2",
      "shortLabel": "GDPVAL-AA",
      "displayLabel": "专业工作",
      "direction": "higher",
      "format": "elo",
      "min": 800,
      "max": 1900,
      "sourceId": "benchmark-aa-gdpval",
      "asOf": "2026-09-10",
      "radar": false,
      "description": "专业工作任务的 Elo，保留 9 月的原始读数。"
    },
    {
      "id": "aa-briefcase",
      "label": "AA-Briefcase v1.1",
      "shortLabel": "AA BRIEFCASE",
      "displayLabel": "知识工作交付",
      "direction": "higher",
      "format": "elo",
      "min": 400,
      "max": 2000,
      "sourceId": "benchmark-aa-briefcase",
      "asOf": "2026-12-13",
      "radar": false,
      "description": "模型交付专业知识工作成果的相对表现，以 Elo 计。",
      "version": "1.1",
      "dateBasis": "observed"
    },
    {
      "id": "terminalbench-vendor",
      "label": "Terminal-Bench 2.1 provider run",
      "shortLabel": "TERMINAL VENDOR",
      "displayLabel": "厂商终端 Agent",
      "direction": "higher",
      "format": "percent",
      "min": 40,
      "max": 90,
      "sourceId": "openai-gpt-56",
      "asOf": "2026-07-09",
      "radar": false,
      "description": "厂商工具环境下的 Terminal-Bench 2.1，保留供查阅。"
    },
    {
      "id": "hle-diamond",
      "label": "HLE-Diamond",
      "shortLabel": "HLE-Diamond",
      "displayLabel": "综合推理",
      "direction": "higher",
      "format": "percent",
      "min": 0,
      "max": 100,
      "sourceId": "benchmark-aa",
      "asOf": "2026-12-13",
      "dateBasis": "observed",
      "radar": false,
      "description": "跨学科知识与推理问题的正确率。"
    },
    {
      "id": "gdp-pdf",
      "label": "GDP.pdf",
      "shortLabel": "GDP.pdf",
      "displayLabel": "文档推理",
      "direction": "higher",
      "format": "percent",
      "min": 0,
      "max": 100,
      "sourceId": "benchmark-aa",
      "asOf": "2026-12-13",
      "dateBasis": "observed",
      "radar": false,
      "description": "读取专业文档后答对全部问题的比例。"
    },
    {
      "id": "automation-aa",
      "label": "AutomationBench-AA",
      "shortLabel": "AutomationBench-AA",
      "displayLabel": "应用操作",
      "direction": "higher",
      "format": "percent",
      "min": 0,
      "max": 100,
      "sourceId": "benchmark-aa",
      "asOf": "2026-12-13",
      "dateBasis": "observed",
      "radar": false,
      "description": "在模拟办公应用中执行多步任务的完成情况。"
    }
  ],
  "providers": [
    {
      "id": "openai",
      "name": "OpenAI",
      "region": "US",
      "accent": "#e8e6df",
      "accentText": "#11120f",
      "latestModelId": "openai-gpt-6-3-astra",
      "cycleLabel": "GPT 系列",
      "releaseHistory": [
        {
          "date": "2025-08-07",
          "label": "GPT-5"
        },
        {
          "date": "2025-12-11",
          "label": "GPT-5.2"
        },
        {
          "date": "2026-04-23",
          "label": "GPT-5.5"
        },
        {
          "date": "2026-07-09",
          "label": "GPT-5.6 Sol"
        },
        {
          "date": "2026-09-03",
          "label": "GPT-6 Astra"
        },
        {
          "date": "2026-09-22",
          "label": "GPT-6 Luna"
        },
        {
          "date": "2026-10-26",
          "label": "GPT-6.1 Terra"
        },
        {
          "date": "2026-11-17",
          "label": "GPT-6.2 Sol"
        },
        {
          "date": "2026-12-11",
          "label": "GPT-6.3 Astra"
        }
      ]
    },
    {
      "id": "anthropic",
      "name": "Anthropic",
      "region": "US",
      "accent": "#d97757",
      "accentText": "#11120f",
      "latestModelId": "anthropic-claude-fable-5-2",
      "cycleLabel": "Claude 系列",
      "releaseHistory": [
        {
          "date": "2025-11-24",
          "label": "Claude Opus 4.5"
        },
        {
          "date": "2026-02-17",
          "label": "Claude Sonnet 4.6"
        },
        {
          "date": "2026-06-09",
          "label": "Claude Fable 5"
        },
        {
          "date": "2026-07-24",
          "label": "Claude Opus 5"
        },
        {
          "date": "2026-09-01",
          "label": "Claude Fable 5.1"
        },
        {
          "date": "2026-09-22",
          "label": "Claude Opus 5.5"
        },
        {
          "date": "2026-09-28",
          "label": "Claude Sonnet 5.5"
        },
        {
          "date": "2026-10-07",
          "label": "Claude Haiku 5.5"
        },
        {
          "date": "2026-11-09",
          "label": "Claude Fable 5.2"
        }
      ]
    },
    {
      "id": "google",
      "name": "Google DeepMind",
      "region": "US",
      "accent": "#4285f4",
      "accentText": "#ece7d6",
      "latestModelId": "google-gemini-4-neon",
      "cycleLabel": "Gemini 系列",
      "releaseHistory": [
        {
          "date": "2025-11-18",
          "label": "Gemini 3 Pro"
        },
        {
          "date": "2026-02-19",
          "label": "Gemini 3.1 Pro"
        },
        {
          "date": "2026-05-12",
          "label": "Gemini 3.5 Flash"
        },
        {
          "date": "2026-07-21",
          "label": "Gemini 3.6 Flash"
        },
        {
          "date": "2026-09-02",
          "label": "Gemini 3.8 Flash"
        },
        {
          "date": "2026-11-10",
          "label": "Gemini 4 Carbon"
        },
        {
          "date": "2026-11-12",
          "label": "Gemini 4 Hydrogen"
        },
        {
          "date": "2026-11-18",
          "label": "Gemini 4 Neon"
        }
      ]
    },
    {
      "id": "xai",
      "name": "xAI",
      "region": "US",
      "accent": "#c7c9c2",
      "accentText": "#11120f",
      "latestModelId": "xai-grok-4-7",
      "cycleLabel": "Grok 系列",
      "releaseHistory": [
        {
          "date": "2025-07-09",
          "label": "Grok 4"
        },
        {
          "date": "2025-11-17",
          "label": "Grok 4.1"
        },
        {
          "date": "2026-05-09",
          "label": "Grok 4.3"
        },
        {
          "date": "2026-07-16",
          "label": "Grok 4.5"
        },
        {
          "date": "2026-08-12",
          "label": "Grok 4.6"
        },
        {
          "date": "2026-09-21",
          "label": "Grok 4.7"
        }
      ]
    },
    {
      "id": "deepseek",
      "name": "DeepSeek",
      "region": "CN",
      "accent": "#4d6bfe",
      "accentText": "#ece7d6",
      "latestModelId": "deepseek-v4-1-flash-1017",
      "cycleLabel": "DeepSeek 系列",
      "releaseHistory": [
        {
          "date": "2025-01-20",
          "label": "DeepSeek-R1"
        },
        {
          "date": "2025-12-01",
          "label": "DeepSeek-V3.2"
        },
        {
          "date": "2026-04-24",
          "label": "DeepSeek-V4 Pro Preview"
        },
        {
          "date": "2026-07-31",
          "label": "DeepSeek-V4 Flash 0731"
        },
        {
          "date": "2026-08-13",
          "label": "DeepSeek-V4 Pro 0813"
        },
        {
          "date": "2026-10-17",
          "label": "DeepSeek V4.1 Flash 1017"
        }
      ]
    },
    {
      "id": "moonshot",
      "name": "Moonshot AI",
      "region": "CN",
      "accent": "#d85c9a",
      "accentText": "#11120f",
      "latestModelId": "moonshot-kimi-k3-1-pro",
      "cycleLabel": "Kimi 系列",
      "releaseHistory": [
        {
          "date": "2025-07-11",
          "label": "Kimi K2"
        },
        {
          "date": "2025-11-06",
          "label": "Kimi K2 Thinking"
        },
        {
          "date": "2026-05-18",
          "label": "Kimi K2.6"
        },
        {
          "date": "2026-07-16",
          "label": "Kimi K3"
        },
        {
          "date": "2026-10-24",
          "label": "Kimi K3.1 Pro"
        }
      ]
    },
    {
      "id": "mistral",
      "name": "Mistral AI",
      "region": "EU",
      "accent": "#f0a202",
      "accentText": "#11120f",
      "latestModelId": "mistral-large-4",
      "cycleLabel": "Mistral 系列",
      "releaseHistory": [
        {
          "date": "2025-05-07",
          "label": "Mistral Medium 3"
        },
        {
          "date": "2025-12-01",
          "label": "Mistral Large 3"
        },
        {
          "date": "2026-04-28",
          "label": "Mistral Medium 3.5"
        },
        {
          "date": "2026-10-29",
          "label": "Mistral Large 4"
        }
      ]
    },
    {
      "id": "qwen",
      "name": "Alibaba Qwen",
      "region": "CN",
      "accent": "#7c6cf2",
      "accentText": "#11120f",
      "latestModelId": "qwen4-35b-a3b",
      "cycleLabel": "Qwen 系列",
      "releaseHistory": [
        {
          "date": "2025-04-29",
          "label": "Qwen3"
        },
        {
          "date": "2025-07-21",
          "label": "Qwen3 2507"
        },
        {
          "date": "2026-01-15",
          "label": "Qwen3 long context"
        },
        {
          "date": "2026-05-20",
          "label": "Qwen3.7 Max"
        },
        {
          "date": "2026-09-02",
          "label": "Qwen3.8 Max 0902"
        },
        {
          "date": "2026-11-16",
          "label": "Qwen4-Max"
        },
        {
          "date": "2026-12-04",
          "label": "Qwen4-35B-A3B"
        }
      ]
    },
    {
      "id": "meta",
      "name": "Meta",
      "region": "US",
      "accent": "#168cf0",
      "accentText": "#11120f",
      "latestModelId": "meta-muse-ember-1-1",
      "cycleLabel": "Llama 与 Muse 系列",
      "releaseHistory": [
        {
          "date": "2024-12-06",
          "label": "Llama 3.3"
        },
        {
          "date": "2025-04-05",
          "label": "Llama 4"
        },
        {
          "date": "2026-04-08",
          "label": "Muse Spark"
        },
        {
          "date": "2026-07-09",
          "label": "Muse Spark 1.1"
        },
        {
          "date": "2026-09-02",
          "label": "Muse Spark 1.3"
        },
        {
          "date": "2026-10-12",
          "label": "Muse Wonder"
        },
        {
          "date": "2026-12-08",
          "label": "Muse Ember 1.1"
        }
      ]
    },
    {
      "id": "cohere",
      "name": "Cohere",
      "region": "CA",
      "accent": "#73c69a",
      "accentText": "#11120f",
      "latestModelId": "cohere-command-a-plus",
      "cycleLabel": "Command 系列",
      "releaseHistory": [
        {
          "date": "2025-03-13",
          "label": "Command A"
        },
        {
          "date": "2025-08-19",
          "label": "Command A Reasoning"
        },
        {
          "date": "2026-05-20",
          "label": "Command A+"
        }
      ]
    },
    {
      "id": "amazon",
      "name": "Amazon",
      "region": "US",
      "accent": "#ff9900",
      "accentText": "#11120f",
      "latestModelId": "amazon-ergo",
      "cycleLabel": "Bedrock 模型",
      "releaseHistory": [
        {
          "date": "2024-12-03",
          "label": "Nova family"
        },
        {
          "date": "2025-04-30",
          "label": "Nova Premier"
        },
        {
          "date": "2025-12-02",
          "label": "Nova 2 family"
        },
        {
          "date": "2026-12-01",
          "label": "Amazon Ergo"
        }
      ]
    },
    {
      "id": "zhipu",
      "name": "Z.ai",
      "region": "CN",
      "accent": "#e5484d",
      "accentText": "#ece7d6",
      "latestModelId": "zhipu-glm-5-4",
      "cycleLabel": "GLM 系列",
      "releaseHistory": [
        {
          "date": "2025-06-30",
          "label": "GLM-4.5"
        },
        {
          "date": "2025-09-30",
          "label": "GLM-4.6"
        },
        {
          "date": "2026-02-11",
          "label": "GLM-5"
        },
        {
          "date": "2026-06-16",
          "label": "GLM-5.2"
        },
        {
          "date": "2026-08-18",
          "label": "GLM-5.3"
        },
        {
          "date": "2026-08-26",
          "label": "GLM-5.3 Flash"
        },
        {
          "date": "2026-11-23",
          "label": "GLM-5.4"
        }
      ]
    },
    {
      "id": "minimax",
      "name": "MiniMax",
      "region": "CN",
      "accent": "#ee6895",
      "accentText": "#11120f",
      "latestModelId": "minimax-m4",
      "cycleLabel": "MiniMax M 系列",
      "releaseHistory": [
        {
          "date": "2026-03-18",
          "label": "M2.7"
        },
        {
          "date": "2026-06-01",
          "label": "M3"
        },
        {
          "date": "2026-12-04",
          "label": "M4"
        }
      ]
    },
    {
      "id": "ling",
      "name": "蚂蚁百灵",
      "region": "CN",
      "accent": "#46c8c7",
      "accentText": "#11120f",
      "latestModelId": "ling-3-2-flash",
      "cycleLabel": "Ling Flash 系列",
      "releaseHistory": [
        {
          "date": "2026-07-23",
          "label": "Ling 3.0 Flash"
        },
        {
          "date": "2026-09-04",
          "label": "Ling 3.0 Flash VL"
        },
        {
          "date": "2026-11-05",
          "label": "Ling 3.2 Flash"
        }
      ]
    }
  ],
  "models": [
    {
      "id": "openai-gpt-6-3-astra",
      "providerId": "openai",
      "name": "GPT-6.3 Astra",
      "modelIds": [
        "gpt-6.3-astra"
      ],
      "releasedAt": "2026-12-11",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1050000,
      "outputTokens": 128000,
      "priceUsd": {
        "inputPerMTok": 8,
        "outputPerMTok": 40,
        "sourceId": "openai-gpt-6-3-astra",
        "asOf": "2026-12-13",
        "note": "标准 API 价。输入超过 272K 时，整次请求输入单价翻倍，输出单价乘 1.5。"
      },
      "posture": "适合跨文件改代码、设计界面和查证资料。可直接读取录音。",
      "watch": "视频理解工具可让模型回看片段，核对画面和声音。",
      "benchmarks": {
        "aa-index": {
          "value": 64.03,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.3 Astra (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 59.7,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.3 Astra (Max)"
        },
        "terminalbench": {
          "value": 66.16,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.3 Astra (Max)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 55.29,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.3 Astra (Max) / Codex",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 48.36,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.3 Astra (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1752.63,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.3 Astra (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 73.9,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.3 Astra (Max)"
        },
        "gdp-pdf": {
          "value": 31.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.3 Astra (Max)"
        },
        "automation-aa": {
          "value": 76.17,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.3 Astra (Max)"
        }
      },
      "sourceRefs": [
        "openai-changelog",
        "openai-gpt-6-3-astra"
      ],
      "contextSourceId": "openai-gpt-6-3-astra",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "meta-muse-ember-1-1",
      "providerId": "meta",
      "name": "Muse Ember 1.1",
      "modelIds": [
        "muse-ember-1.1"
      ],
      "releasedAt": "2026-12-08",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1048576,
      "outputTokens": 524288,
      "priceUsd": {
        "inputPerMTok": 0.07,
        "outputPerMTok": 0.35,
        "sourceId": "meta-pricing",
        "asOf": "2026-12-13",
        "note": "图示为标准 API 价，长上下文不加价。12 月 8 日起有短期限免活动，未计入比较。"
      },
      "posture": "适合大批量文档和图像处理，可作为子任务模型。",
      "watch": "长请求仍按标准单价计费，适合与分档计价的小模型对照。",
      "benchmarks": {
        "aa-index": {
          "value": 40.76,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Ember 1.1 (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 256.47,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Ember 1.1 (Max)"
        },
        "terminalbench": {
          "value": 54.04,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Ember 1.1 (Max)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 45.94,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Ember 1.1 (Max) / Muse Code",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 29.73,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Ember 1.1 (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1568.75,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Ember 1.1 (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 29,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Ember 1.1 (Max)"
        },
        "gdp-pdf": {
          "value": 27.4,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Ember 1.1 (Max)"
        },
        "automation-aa": {
          "value": 71.59,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Ember 1.1 (Max)"
        }
      },
      "sourceRefs": [
        "meta-ember",
        "meta-pricing",
        "meta-spec",
        "meta-ember-intro"
      ],
      "contextSourceId": "meta-spec",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "qwen4-35b-a3b",
      "providerId": "qwen",
      "name": "Qwen4-35B-A3B",
      "modelIds": [
        "qwen4-35b-a3b"
      ],
      "releasedAt": "2026-12-04",
      "stage": "open-weight",
      "access": [
        "api",
        "open-weight"
      ],
      "contextTokens": 1000000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 0.06,
        "outputPerMTok": 0.36,
        "sourceId": "qwen4-small",
        "asOf": "2026-12-13",
        "note": "QwenCloud 国际站 International 档，输入未命中缓存。"
      },
      "posture": "开放权重，350 亿参数中每次推理激活约 30 亿。支持图片、视频和长文档。",
      "watch": "部署开放权重时另算显存和计算成本。",
      "benchmarks": {
        "aa-index": {
          "value": 24.71,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 35B A3B (Xhigh)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 116.39,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 35B A3B (Xhigh)"
        },
        "terminalbench": {
          "value": 21.21,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 35B A3B (Xhigh)",
          "version": "4.1"
        },
        "frontier-code": {
          "value": 16.06,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 35B A3B (Xhigh)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1485.85,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 35B A3B (Xhigh)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 11.1,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 35B A3B (Xhigh)"
        },
        "gdp-pdf": {
          "value": 15.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 35B A3B (Xhigh)"
        },
        "automation-aa": {
          "value": 57.89,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 35B A3B (Xhigh)"
        }
      },
      "sourceRefs": [
        "qwen-changelog",
        "qwen4-small"
      ],
      "contextSourceId": "qwen4-small",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "minimax-m4",
      "providerId": "minimax",
      "name": "MiniMax M4",
      "modelIds": [
        "MiniMax-M4"
      ],
      "releasedAt": "2026-12-04",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1000000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 0.8,
        "outputPerMTok": 3.1,
        "sourceId": "minimax-pricing",
        "asOf": "2026-12-13",
        "note": "标准 API，缓存命中输入每百万 tokens $0.05。"
      },
      "posture": "支持图像、文本和百万上下文。发布公告提到开放权重计划，暂按 API 版收录。",
      "watch": "读取相同的长文档时，缓存命中输入的单价从 $0.80 降到 $0.05。",
      "benchmarks": {
        "aa-index": {
          "value": 46.7,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "MiniMax-M4 (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 76.75,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "MiniMax-M4 (Max)"
        },
        "terminalbench": {
          "value": 56.06,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "MiniMax-M4 (Max)",
          "version": "4.1"
        },
        "frontier-code": {
          "value": 32.92,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "MiniMax-M4 (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1626.76,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "MiniMax-M4 (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 43.7,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "MiniMax-M4 (Max)"
        },
        "gdp-pdf": {
          "value": 27.4,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "MiniMax-M4 (Max)"
        },
        "automation-aa": {
          "value": 70.59,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "MiniMax-M4 (Max)"
        }
      },
      "sourceRefs": [
        "minimax-m4",
        "minimax-pricing"
      ],
      "contextSourceId": "minimax-m4",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "amazon-ergo",
      "providerId": "amazon",
      "name": "Amazon Ergo",
      "modelIds": [
        "amazon.ergo-1.0",
        "global.amazon.ergo-1.0",
        "us.amazon.ergo-1.0"
      ],
      "releasedAt": "2026-12-01",
      "stage": "open-weight",
      "access": [
        "api",
        "open-weight"
      ],
      "contextTokens": 1000000,
      "outputTokens": 131072,
      "priceUsd": {
        "inputPerMTok": 1,
        "outputPerMTok": 3,
        "sourceId": "amazon-ergo",
        "asOf": "2026-12-13",
        "note": "按 Bedrock 全球跨区标准价。美国跨区每百万 tokens 输入 $1.10、输出 $3.30。"
      },
      "posture": "开放权重，面向长时间的编程与专业任务。",
      "watch": "按需调用与自行部署的成本需分开计算。",
      "benchmarks": {
        "aa-index": {
          "value": 38.02,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Amazon Ergo",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 333.38,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Amazon Ergo"
        },
        "terminalbench": {
          "value": 48.99,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Amazon Ergo",
          "version": "4.1"
        },
        "frontier-code": {
          "value": 28.75,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Amazon Ergo",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1629.34,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Amazon Ergo",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 20.5,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Amazon Ergo"
        },
        "gdp-pdf": {
          "value": 16.2,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Amazon Ergo"
        },
        "automation-aa": {
          "value": 69.05,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Amazon Ergo"
        }
      },
      "sourceRefs": [
        "amazon-ergo"
      ],
      "contextSourceId": "amazon-ergo",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "zhipu-glm-5-4",
      "providerId": "zhipu",
      "name": "GLM-5.4",
      "modelIds": [
        "glm-5.4"
      ],
      "releasedAt": "2026-11-23",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1000000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 1.4,
        "outputPerMTok": 4.4,
        "sourceId": "zhipu-pricing",
        "asOf": "2026-12-13",
        "note": "Z.ai 国际站标准价，缓存命中输入每百万 tokens $0.26。"
      },
      "posture": "GLM 首款采用循环 Transformer 架构的旗舰型号，保持与 5.3 相同的 API 价格。",
      "watch": "同价的 GLM-5.3 已开放权重，选型时可同时考虑部署方式。",
      "benchmarks": {
        "aa-index": {
          "value": 41.68,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.4 (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 94.02,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.4 (Max)"
        },
        "terminalbench": {
          "value": 46.46,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.4 (Max)",
          "version": "4.1"
        },
        "frontier-code": {
          "value": 28.24,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.4 (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1652.71,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.4 (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 36.9,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.4 (Max)"
        },
        "gdp-pdf": {
          "value": 21.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.4 (Max)"
        },
        "automation-aa": {
          "value": 69.37,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.4 (Max)"
        }
      },
      "sourceRefs": [
        "zhipu-54",
        "zhipu-pricing"
      ],
      "contextSourceId": "zhipu-54",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "google-gemini-4-neon",
      "providerId": "google",
      "name": "Gemini 4 Neon",
      "modelIds": [
        "gemini-4-neon"
      ],
      "releasedAt": "2026-11-18",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1048576,
      "outputTokens": 65536,
      "priceUsd": {
        "inputPerMTok": 3,
        "outputPerMTok": 15,
        "sourceId": "google-gemini-4-neon",
        "asOf": "2026-12-13",
        "note": "付费标准价，输出含思考 tokens。普通同步输出上限 65,536，长输出模式可扩展到共享窗口上限。"
      },
      "posture": "支持四档思考强度，可处理长文档与复杂编程任务。",
      "watch": "比较 high 与 xhigh 档位时，留意思考 tokens 的开销。",
      "benchmarks": {
        "aa-index": {
          "value": 61.55,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Neon (Xhigh)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 113.8,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Neon (Xhigh)"
        },
        "terminalbench": {
          "value": 65.15,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Neon (Xhigh)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 58.64,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Neon (Xhigh) / Antigravity CLI",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 44.41,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Neon (Xhigh)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1692.47,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Neon (Xhigh)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 71.3,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Neon (Xhigh)"
        },
        "gdp-pdf": {
          "value": 28,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Neon (Xhigh)"
        },
        "automation-aa": {
          "value": 79.34,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Neon (Xhigh)"
        },
        "arena-elo": {
          "value": 1512,
          "rank": 3,
          "variant": "Gemini 4 Neon (xHigh)",
          "sourceId": "benchmark-arena-reprint",
          "asOf": "2026-11-22",
          "note": "档位取 Arena 原榜的 xHigh，转载页面简写 High。"
        }
      },
      "sourceRefs": [
        "google-changelog",
        "google-gemini-4-neon"
      ],
      "contextSourceId": "google-gemini-4-neon",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "openai-gpt-6-2-sol",
      "providerId": "openai",
      "name": "GPT-6.2 Sol",
      "modelIds": [
        "gpt-6.2-sol"
      ],
      "releasedAt": "2026-11-17",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1050000,
      "outputTokens": 128000,
      "priceUsd": {
        "inputPerMTok": 2,
        "outputPerMTok": 10,
        "sourceId": "openai-gpt-6-2-sol",
        "asOf": "2026-12-13",
        "note": "标准 API 价。输入超过 272K 时，整次请求输入单价翻倍，输出单价乘 1.5。"
      },
      "posture": "适合日常写代码和调用工具，标准输出价是 6.3 Astra 的四分之一。",
      "watch": "使用工具调用时需要 Responses API。",
      "benchmarks": {
        "aa-index": {
          "value": 57.26,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.2 Sol (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 55.19,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.2 Sol (Max)"
        },
        "terminalbench": {
          "value": 60.1,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.2 Sol (Max)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 48.62,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.2 Sol (Max) / Codex",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 44.38,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.2 Sol (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1608.05,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.2 Sol (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 64,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.2 Sol (Max)"
        },
        "gdp-pdf": {
          "value": 30,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.2 Sol (Max)"
        },
        "automation-aa": {
          "value": 71.28,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.2 Sol (Max)"
        }
      },
      "sourceRefs": [
        "openai-changelog",
        "openai-gpt-6-2-sol"
      ],
      "contextSourceId": "openai-gpt-6-2-sol",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "qwen4-max",
      "providerId": "qwen",
      "name": "Qwen4-Max",
      "modelIds": [
        "qwen4-max"
      ],
      "releasedAt": "2026-11-16",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1000000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 1.5,
        "outputPerMTok": 4.5,
        "sourceId": "qwen4-max-price",
        "asOf": "2026-12-13",
        "note": "QwenCloud 国际站 International 档，输入未命中缓存。"
      },
      "posture": "支持文本、图片和视频。11 月 25 日起预览版请求转到正式版，按正式版计费。",
      "watch": "11 月 25 日前的预览调用需另核对型号与账单。",
      "benchmarks": {
        "aa-index": {
          "value": 42.79,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 Max",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 91.95,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 Max"
        },
        "terminalbench": {
          "value": 47.47,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 Max",
          "version": "4.1"
        },
        "frontier-code": {
          "value": 26.45,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 Max",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1679.05,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 Max",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 44.9,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 Max"
        },
        "gdp-pdf": {
          "value": 26.2,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 Max"
        },
        "automation-aa": {
          "value": 72.56,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Qwen4 Max"
        }
      },
      "sourceRefs": [
        "qwen4-max",
        "qwen4-max-price"
      ],
      "contextSourceId": "qwen4-max-price",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "google-gemini-4-hydrogen",
      "providerId": "google",
      "name": "Gemini 4 Hydrogen",
      "modelIds": [
        "gemini-4-hydrogen"
      ],
      "releasedAt": "2026-11-12",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1048576,
      "outputTokens": 65536,
      "priceUsd": {
        "inputPerMTok": 1.5,
        "outputPerMTok": 7.5,
        "sourceId": "google-gemini-4-hydrogen",
        "asOf": "2026-12-13",
        "note": "付费标准价，输出含思考 tokens。普通同步输出上限 65,536，长输出模式可扩展到共享窗口上限。"
      },
      "posture": "适合日常写代码和执行多步任务，也提供免费额度。",
      "watch": "标准单价与 2027 年起 Gemini 3.8 Flash 的公布价相同。",
      "benchmarks": {
        "aa-index": {
          "value": 54.07,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Hydrogen (Xhigh)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 188.77,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Hydrogen (Xhigh)"
        },
        "terminalbench": {
          "value": 55.05,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Hydrogen (Xhigh)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 52.32,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Hydrogen (Xhigh) / Antigravity CLI",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 38.96,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Hydrogen (Xhigh)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1562.75,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Hydrogen (Xhigh)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 58.8,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Hydrogen (Xhigh)"
        },
        "gdp-pdf": {
          "value": 27.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Hydrogen (Xhigh)"
        },
        "automation-aa": {
          "value": 76.14,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Hydrogen (Xhigh)"
        },
        "arena-elo": {
          "value": 1490,
          "rank": 17,
          "variant": "Gemini 4 Hydrogen (High)",
          "sourceId": "benchmark-arena-reprint",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "google-changelog",
        "google-gemini-4-hydrogen"
      ],
      "contextSourceId": "google-gemini-4-hydrogen",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "google-gemini-4-carbon",
      "providerId": "google",
      "name": "Gemini 4 Carbon",
      "modelIds": [
        "gemini-4-carbon"
      ],
      "releasedAt": "2026-11-10",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1048576,
      "outputTokens": 65536,
      "priceUsd": {
        "inputPerMTok": 4,
        "outputPerMTok": 20,
        "sourceId": "google-gemini-4-carbon",
        "asOf": "2026-12-13",
        "note": "付费标准价，输出含思考 tokens。普通同步输出上限 65,536，长输出模式可扩展到共享窗口上限。"
      },
      "posture": "适合复杂软件工程、数学推理和科学问题。",
      "watch": "记录的是 11 月 10 日正式开放 API 的日期。11 月优惠已结束。",
      "benchmarks": {
        "aa-index": {
          "value": 60.13,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Carbon (High)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 80.01,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Carbon (High)"
        },
        "terminalbench": {
          "value": 66.16,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Carbon (High)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 55.47,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Carbon (High) / Antigravity CLI",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 40.56,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Carbon (High)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1610.63,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Carbon (High)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 69.1,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Carbon (High)"
        },
        "gdp-pdf": {
          "value": 28.4,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Carbon (High)"
        },
        "automation-aa": {
          "value": 77.82,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 4 Carbon (High)"
        },
        "arena-elo": {
          "value": 1527,
          "rank": 1,
          "variant": "Gemini 4 Carbon (High)",
          "sourceId": "benchmark-arena",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "google-changelog",
        "google-gemini-4-carbon"
      ],
      "contextSourceId": "google-gemini-4-carbon",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "anthropic-claude-fable-5-2",
      "providerId": "anthropic",
      "name": "Claude Fable 5.2",
      "modelIds": [
        "claude-fable-5-2"
      ],
      "releasedAt": "2026-11-09",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1000000,
      "outputTokens": 128000,
      "priceUsd": {
        "inputPerMTok": 8,
        "outputPerMTok": 40,
        "sourceId": "anthropic-pricing",
        "asOf": "2026-12-13",
        "note": "Claude API 标准价，不含加速与批处理。"
      },
      "posture": "适合持续多轮推理、拆解和执行复杂任务。",
      "watch": "与 Fable 5.1 相比，标准输入和输出单价都降低了 20%。",
      "benchmarks": {
        "aa-index": {
          "value": 64.77,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Fable 5.2 (Max, Default Fallback)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 108.37,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Fable 5.2 (Max, Default Fallback)"
        },
        "terminalbench": {
          "value": 61.62,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Fable 5.2 (Max, Default Fallback)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 55.74,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Fable 5.2 (Max, Default Fallback) / Claude Code",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 48.76,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Fable 5.2 (Max, Default Fallback)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1776.2,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Fable 5.2 (Max, Default Fallback)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 80.2,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Fable 5.2 (Max, Default Fallback)"
        },
        "gdp-pdf": {
          "value": 24.2,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Fable 5.2 (Max, Default Fallback)"
        },
        "automation-aa": {
          "value": 76.42,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Fable 5.2 (Max, Default Fallback)"
        },
        "arena-elo": {
          "value": 1502,
          "rank": 8,
          "variant": "Claude Fable 5.2 (Max)",
          "sourceId": "benchmark-arena-reprint",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "anthropic-releases",
        "anthropic-pricing",
        "anthropic-models"
      ],
      "contextSourceId": "anthropic-models",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "ling-3-2-flash",
      "providerId": "ling",
      "name": "Ling 3.2 Flash",
      "modelIds": [
        "Ling-3.2-flash"
      ],
      "releasedAt": "2026-11-05",
      "stage": "open-weight",
      "access": [
        "api",
        "open-weight"
      ],
      "contextTokens": 1000000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 0.3,
        "outputPerMTok": 0.9,
        "sourceId": "ling-price",
        "asOf": "2026-12-13",
        "note": "采用厂商列出的 OpenRouter 与 ZenMux 美元参考价。直连每百万 tokens 输入 ¥2、输出 ¥6。"
      },
      "posture": "支持图片、文本和视频，已开放权重。发布日期按百灵 API 首发日记录。",
      "watch": "Flash 与 Air 是不同的型号，图中选用厂商公布的 Flash 美元参考价。",
      "benchmarks": {
        "aa-index": {
          "value": 32.66,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Ling 3.2 Flash",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 111.43,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Ling 3.2 Flash"
        },
        "terminalbench": {
          "value": 35.35,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Ling 3.2 Flash",
          "version": "4.1"
        },
        "frontier-code": {
          "value": 17.39,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Ling 3.2 Flash",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1533.18,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Ling 3.2 Flash",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 18.5,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Ling 3.2 Flash"
        },
        "gdp-pdf": {
          "value": 24.8,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Ling 3.2 Flash"
        },
        "automation-aa": {
          "value": 64.38,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Ling 3.2 Flash"
        }
      },
      "sourceRefs": [
        "ling-changelog",
        "ling-price",
        "ling-weights"
      ],
      "contextSourceId": "ling-changelog",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "mistral-large-4",
      "providerId": "mistral",
      "name": "Mistral Large 4",
      "modelIds": [
        "mistral-large-4-0"
      ],
      "releasedAt": "2026-10-29",
      "stage": "open-weight",
      "access": [
        "api",
        "open-weight"
      ],
      "contextTokens": 1000000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 0.7,
        "outputPerMTok": 2.1,
        "sourceId": "mistral-large-4-price",
        "asOf": "2026-12-13",
        "note": "标准 API，缓存命中输入每百万 tokens $0.07。"
      },
      "posture": "10 月 6 日开放预览，29 日发布正式版。上下文从 Medium 3.5 的 256K 扩展到 1M。",
      "watch": "可同时对照公开 API 定价和本地部署成本。",
      "benchmarks": {
        "aa-index": {
          "value": 26.12,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Mistral Large 4 (High)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 80.47,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Mistral Large 4 (High)"
        },
        "terminalbench": {
          "value": 24.75,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Mistral Large 4 (High)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 40.59,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Mistral Large 4 (High) / Mistral Vibe",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 14.96,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Mistral Large 4 (High)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1344.13,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Mistral Large 4 (High)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 17.3,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Mistral Large 4 (High)"
        },
        "gdp-pdf": {
          "value": 17.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Mistral Large 4 (High)"
        },
        "automation-aa": {
          "value": 57.83,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Mistral Large 4 (High)"
        }
      },
      "sourceRefs": [
        "mistral-large-4",
        "mistral-large-4-price"
      ],
      "contextSourceId": "mistral-large-4-price",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "openai-gpt-6-1-terra",
      "providerId": "openai",
      "name": "GPT-6.1 Terra",
      "modelIds": [
        "gpt-6.1-terra"
      ],
      "releasedAt": "2026-10-26",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1050000,
      "outputTokens": 128000,
      "priceUsd": {
        "inputPerMTok": 1,
        "outputPerMTok": 5,
        "sourceId": "openai-gpt-6-1-terra",
        "asOf": "2026-12-13",
        "note": "标准 API 价。输入超过 272K 时，整次请求输入单价翻倍，输出单价乘 1.5。"
      },
      "posture": "能读技术图纸、匹配商品照片和操作屏幕。",
      "watch": "大量看图时，输入用量会影响总成本。",
      "benchmarks": {
        "aa-index": {
          "value": 51.39,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.1 Terra (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 61.81,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.1 Terra (Max)"
        },
        "terminalbench": {
          "value": 56.57,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.1 Terra (Max)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 48.65,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.1 Terra (Max) / Codex",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 42.08,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.1 Terra (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1396.67,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.1 Terra (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 47.3,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.1 Terra (Max)"
        },
        "gdp-pdf": {
          "value": 28.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.1 Terra (Max)"
        },
        "automation-aa": {
          "value": 60.17,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6.1 Terra (Max)"
        }
      },
      "sourceRefs": [
        "openai-changelog",
        "openai-gpt-6-1-terra"
      ],
      "contextSourceId": "openai-gpt-6-1-terra",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "moonshot-kimi-k3-1-pro",
      "providerId": "moonshot",
      "name": "Kimi K3.1 Pro",
      "modelIds": [
        "kimi-k3.1-pro"
      ],
      "releasedAt": "2026-10-24",
      "stage": "open-weight",
      "access": [
        "api",
        "open-weight"
      ],
      "contextTokens": 1048576,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 2,
        "outputPerMTok": 10,
        "sourceId": "kimi-pricing",
        "asOf": "2026-12-13",
        "note": "标准版价格。Highspeed 每百万 tokens 输入 $4、输出 $20。"
      },
      "posture": "K3 的后训练版本，支持看图和长任务。每百万输出 tokens 从 K3 的 $15 降至 $10。",
      "watch": "AA 终端任务成功率为 68.18%，与生成速度分开比较。",
      "benchmarks": {
        "aa-index": {
          "value": 46.55,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Kimi K3.1 Pro",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 30.01,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Kimi K3.1 Pro"
        },
        "terminalbench": {
          "value": 68.18,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Kimi K3.1 Pro",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 48.64,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Kimi K3.1 Pro / Kimi Code CLI",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 25.45,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Kimi K3.1 Pro",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1664.44,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Kimi K3.1 Pro",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 37.3,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Kimi K3.1 Pro"
        },
        "gdp-pdf": {
          "value": 31.4,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Kimi K3.1 Pro"
        },
        "automation-aa": {
          "value": 73.3,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Kimi K3.1 Pro"
        },
        "arena-elo": {
          "value": 1483,
          "rank": 27,
          "variant": "Kimi K3.1 Pro (Max)",
          "sourceId": "benchmark-arena-reprint",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "kimi-31-pro",
        "kimi-31-weights",
        "kimi-pricing"
      ],
      "contextSourceId": "kimi-31-weights",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "deepseek-v4-1-flash-1017",
      "providerId": "deepseek",
      "name": "DeepSeek V4.1 Flash 1017",
      "modelIds": [
        "deepseek-flash"
      ],
      "releasedAt": "2026-10-17",
      "stage": "open-weight",
      "access": [
        "api",
        "open-weight"
      ],
      "contextTokens": 1000000,
      "outputTokens": 384000,
      "priceUsd": {
        "inputPerMTok": 0.3,
        "outputPerMTok": 1.2,
        "sourceId": "deepseek-pricing",
        "asOf": "2026-12-13",
        "note": "高峰价。北京时间周一至周五 09–12、14–18 时为高峰，中国法定假日除外。其他时段输入与输出减半。"
      },
      "posture": "旧版 Flash 请求已转到 1017，支持图像输入。每百万输出 tokens 高峰 $1.20，闲时 $0.60。",
      "watch": "处理同样的批量任务，闲时的输入和输出单价均为高峰的一半。",
      "benchmarks": {
        "aa-index": {
          "value": 32.4,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4.1 Flash 1017 (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 212.48,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4.1 Flash 1017 (Max)"
        },
        "terminalbench": {
          "value": 32.32,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4.1 Flash 1017 (Max)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 36.83,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4.1 Flash 1017 (Max) / DeepSeek Harness",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 28.24,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4.1 Flash 1017 (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1570.42,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4.1 Flash 1017 (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 25.3,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4.1 Flash 1017 (Max)"
        },
        "gdp-pdf": {
          "value": 17.2,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4.1 Flash 1017 (Max)"
        },
        "automation-aa": {
          "value": 66.64,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4.1 Flash 1017 (Max)"
        }
      },
      "sourceRefs": [
        "deepseek-v4-flash",
        "deepseek-pricing"
      ],
      "contextSourceId": "deepseek-pricing",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "meta-muse-wonder",
      "providerId": "meta",
      "name": "Muse Wonder",
      "modelIds": [
        "muse-wonder-1.0"
      ],
      "releasedAt": "2026-10-12",
      "stage": "preview",
      "access": [
        "api"
      ],
      "contextTokens": 1048576,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 4,
        "outputPerMTok": 20,
        "sourceId": "meta-pricing",
        "asOf": "2026-12-13",
        "note": "按 Meta Model API 标准价计费。"
      },
      "posture": "可规划多步任务、调用多个工具和分派子任务。",
      "watch": "Model API 预览版，需与 Muse Code 订阅的 Full 版本区分。",
      "benchmarks": {
        "aa-index": {
          "value": 43.73,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 102.86,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder (Max)"
        },
        "terminalbench": {
          "value": 53.54,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder (Max)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 44.48,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder (Max) / Muse Code",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 27.88,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1658.65,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 39,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder (Max)"
        },
        "gdp-pdf": {
          "value": 30.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder (Max)"
        },
        "automation-aa": {
          "value": 68.09,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder (Max)"
        },
        "arena-elo": {
          "value": 1512,
          "rank": 4,
          "variant": "Muse Wonder (Max)",
          "sourceId": "benchmark-arena-reprint",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "meta-wonder",
        "meta-pricing",
        "meta-spec"
      ],
      "contextSourceId": "meta-spec",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "meta-muse-wonder-full",
      "providerId": "meta",
      "name": "Muse Wonder Full",
      "modelIds": [
        "muse-wonder-full-1.0"
      ],
      "releasedAt": "2026-10-12",
      "stage": "frontier",
      "access": [
        "muse-code"
      ],
      "contextTokens": 1000000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": null,
        "outputPerMTok": null,
        "sourceId": "meta-wonder-spec",
        "asOf": "2026-12-13",
        "note": "仅在 Muse Code 订阅中提供，无独立的按量 API 单价。"
      },
      "posture": "Muse Code 订阅提供的高阶版本，面向复杂任务。",
      "watch": "订阅费无法换算成统一的每百万 tokens 报价。",
      "benchmarks": {
        "aa-index": {
          "value": 49.93,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder Full (Max)",
          "version": "5.0.2"
        },
        "terminalbench": {
          "value": 55.56,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder Full (Max)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 54.48,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder Full (Max) / Muse Code",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 37.76,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder Full (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1729.32,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder Full (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 48.5,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder Full (Max)"
        },
        "gdp-pdf": {
          "value": 32.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder Full (Max)"
        },
        "automation-aa": {
          "value": 71.33,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Wonder Full (Max)"
        }
      },
      "sourceRefs": [
        "meta-wonder",
        "meta-wonder-spec"
      ],
      "contextSourceId": "meta-wonder-spec",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "anthropic-claude-haiku-5-5",
      "providerId": "anthropic",
      "name": "Claude Haiku 5.5",
      "modelIds": [
        "claude-haiku-5-5"
      ],
      "releasedAt": "2026-10-07",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1000000,
      "outputTokens": 128000,
      "priceUsd": {
        "inputPerMTok": 0.1,
        "outputPerMTok": 0.5,
        "sourceId": "anthropic-pricing",
        "asOf": "2026-12-13",
        "note": "按输入不超过 100K 计算。超过后，每百万 tokens 输入 $0.50、输出 $2.50。"
      },
      "posture": "适合短请求分类、字段提取和请求分流。",
      "watch": "单次提示超过 10 万 tokens 时，输入与输出单价都涨到短请求的 5 倍。",
      "benchmarks": {
        "aa-index": {
          "value": 36.54,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Haiku 5.5 (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 257.09,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Haiku 5.5 (Max)"
        },
        "terminalbench": {
          "value": 33.33,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Haiku 5.5 (Max)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 29.59,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Haiku 5.5 (Max) / Claude Code",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 34.93,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Haiku 5.5 (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1567.85,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Haiku 5.5 (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 29.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Haiku 5.5 (Max)"
        },
        "gdp-pdf": {
          "value": 20.8,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Haiku 5.5 (Max)"
        },
        "automation-aa": {
          "value": 35.41,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Haiku 5.5 (Max)"
        }
      },
      "sourceRefs": [
        "anthropic-releases",
        "anthropic-pricing",
        "anthropic-models"
      ],
      "contextSourceId": "anthropic-models",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "anthropic-claude-sonnet-5-5",
      "providerId": "anthropic",
      "name": "Claude Sonnet 5.5",
      "modelIds": [
        "claude-sonnet-5-5"
      ],
      "releasedAt": "2026-09-28",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1000000,
      "outputTokens": 128000,
      "priceUsd": {
        "inputPerMTok": 2,
        "outputPerMTok": 10,
        "sourceId": "anthropic-pricing",
        "asOf": "2026-12-13",
        "note": "Claude API 标准价，不含加速与批处理。"
      },
      "posture": "适合日常编程和工具调用，标准输出价为 Opus 5.5 的一半。",
      "watch": "反复读取相同长文档时，可比较命中缓存后的实际费用。",
      "benchmarks": {
        "aa-index": {
          "value": 54.73,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Sonnet 5.5 (Max, Default Fallback)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 146.84,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Sonnet 5.5 (Max, Default Fallback)"
        },
        "terminalbench": {
          "value": 65.15,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Sonnet 5.5 (Max, Default Fallback)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 56.33,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Sonnet 5.5 (Max, Default Fallback) / Claude Code",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 41.94,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Sonnet 5.5 (Max, Default Fallback)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1804.88,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Sonnet 5.5 (Max, Default Fallback)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 53.3,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Sonnet 5.5 (Max, Default Fallback)"
        },
        "gdp-pdf": {
          "value": 25.8,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Sonnet 5.5 (Max, Default Fallback)"
        },
        "automation-aa": {
          "value": 71.77,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Sonnet 5.5 (Max, Default Fallback)"
        }
      },
      "sourceRefs": [
        "anthropic-releases",
        "anthropic-pricing",
        "anthropic-models"
      ],
      "contextSourceId": "anthropic-models",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "openai-gpt-6-luna",
      "providerId": "openai",
      "name": "GPT-6 Luna",
      "modelIds": [
        "gpt-6-luna"
      ],
      "releasedAt": "2026-09-22",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1050000,
      "outputTokens": 128000,
      "priceUsd": {
        "inputPerMTok": 0.1,
        "outputPerMTok": 0.5,
        "sourceId": "openai-gpt-6-luna",
        "asOf": "2026-12-13",
        "note": "标准 API 价。输入超过 272K 时，整次请求输入单价翻倍，输出单价乘 1.5。"
      },
      "posture": "适合批量分类、提取字段和处理固定格式的请求。",
      "watch": "先对照真实样本核对错误率，再决定是否批量切换。",
      "benchmarks": {
        "aa-index": {
          "value": 27.86,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6 Luna (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 148.73,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6 Luna (Max)"
        },
        "terminalbench": {
          "value": 12.63,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6 Luna (Max)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 25.89,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6 Luna (Max) / Codex",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 25.17,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6 Luna (Max)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1334.71,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6 Luna (Max)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 22.2,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6 Luna (Max)"
        },
        "gdp-pdf": {
          "value": 22.8,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6 Luna (Max)"
        },
        "automation-aa": {
          "value": 53.17,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-6 Luna (Max)"
        }
      },
      "sourceRefs": [
        "openai-changelog",
        "openai-gpt-6-luna"
      ],
      "contextSourceId": "openai-gpt-6-luna",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "anthropic-claude-opus-5-5",
      "providerId": "anthropic",
      "name": "Claude Opus 5.5",
      "modelIds": [
        "claude-opus-5-5"
      ],
      "releasedAt": "2026-09-22",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1000000,
      "outputTokens": 128000,
      "priceUsd": {
        "inputPerMTok": 4,
        "outputPerMTok": 20,
        "sourceId": "anthropic-pricing",
        "asOf": "2026-12-13",
        "note": "Claude API 标准价，不含加速与批处理。"
      },
      "posture": "适合长时间的代码修改和知识工作，支持自适应思考。",
      "watch": "思考始终开启，可调节思考深度。",
      "benchmarks": {
        "aa-index": {
          "value": 59.12,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Opus 5.5 (Max, Default Fallback)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 116.53,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Opus 5.5 (Max, Default Fallback)"
        },
        "terminalbench": {
          "value": 59.09,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Opus 5.5 (Max, Default Fallback)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 58.16,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Opus 5.5 (Max, Default Fallback) / Claude Code",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 46.9,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Opus 5.5 (Max, Default Fallback)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1790.57,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Opus 5.5 (Max, Default Fallback)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 67.9,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Opus 5.5 (Max, Default Fallback)"
        },
        "gdp-pdf": {
          "value": 26.2,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Opus 5.5 (Max, Default Fallback)"
        },
        "automation-aa": {
          "value": 69.54,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Claude Opus 5.5 (Max, Default Fallback)"
        },
        "arena-elo": {
          "value": 1507,
          "rank": 5,
          "variant": "Claude Opus 5.5 (High)",
          "sourceId": "benchmark-arena-reprint",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "anthropic-releases",
        "anthropic-pricing",
        "anthropic-models"
      ],
      "contextSourceId": "anthropic-models",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "xai-grok-4-7",
      "providerId": "xai",
      "name": "Grok 4.7",
      "modelIds": [
        "grok-4.7"
      ],
      "releasedAt": "2026-09-21",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 500000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 2,
        "outputPerMTok": 6,
        "sourceId": "xai-releases",
        "asOf": "2026-12-13",
        "note": "按低于 200K 的输入计算。超过 200K 时，每百万 tokens 输入 $4、输出 $12。"
      },
      "posture": "支持文字、图片和工具调用，提供四档思考强度。",
      "watch": "Grok 4.7 Fast 使用相同模型和加速硬件，费用另计。",
      "benchmarks": {
        "aa-index": {
          "value": 35.37,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Grok 4.7 (Xhigh)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 100.18,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Grok 4.7 (Xhigh)"
        },
        "terminalbench": {
          "value": 24.24,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Grok 4.7 (Xhigh)",
          "version": "4.1"
        },
        "aa-coding-agent": {
          "value": 41.64,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Grok 4.7 (Xhigh) / Grok Build",
          "version": "2.1"
        },
        "frontier-code": {
          "value": 28.88,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Grok 4.7 (Xhigh)",
          "version": "2.0"
        },
        "aa-briefcase": {
          "value": 1629.6,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Grok 4.7 (Xhigh)",
          "version": "1.1"
        },
        "hle-diamond": {
          "value": 23.2,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Grok 4.7 (Xhigh)"
        },
        "gdp-pdf": {
          "value": 20,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Grok 4.7 (Xhigh)"
        },
        "automation-aa": {
          "value": 65.56,
          "sourceId": "benchmark-aa",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Grok 4.7 (Xhigh)"
        }
      },
      "sourceRefs": [
        "xai-releases"
      ],
      "contextSourceId": "xai-releases",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "google-gemini-3-8-flash",
      "providerId": "google",
      "name": "Gemini 3.8 Flash",
      "modelIds": [
        "gemini-3.8-flash"
      ],
      "releasedAt": "2026-09-02",
      "stage": "frontier",
      "access": [
        "api"
      ],
      "contextTokens": 1048576,
      "outputTokens": 65536,
      "priceUsd": {
        "inputPerMTok": 0.75,
        "outputPerMTok": 3.75,
        "sourceId": "google-pricing",
        "asOf": "2026-12-13",
        "note": "优惠价至 2026-12-31。2027-01-01 起每百万 tokens 输入 $1.50、输出 $7.50。"
      },
      "posture": "支持图片和视频，当前采用年末前的优惠价。",
      "watch": "关注长任务中的实际耗时，以及 2027 年起的价格变化。",
      "benchmarks": {
        "gdpval-aa-v2": {
          "value": 1463.81,
          "sourceId": "benchmark-aa",
          "asOf": "2026-09-10",
          "dateBasis": "observed",
          "variant": "Gemini 3.8 Flash (high)"
        },
        "aa-index": {
          "value": 31,
          "sourceId": "benchmark-aa-google",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 3.8 Flash (High)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 107,
          "sourceId": "benchmark-aa-google",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Gemini 3.8 Flash (High)"
        },
        "arena-elo": {
          "value": 1498,
          "rank": 11,
          "variant": "Gemini 3.8 Flash (High)",
          "sourceId": "benchmark-arena",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "google-gemini-38",
        "google-pricing"
      ],
      "contextSourceId": "google-gemini-38",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "meta-muse-spark-1-3",
      "providerId": "meta",
      "name": "Muse Spark 1.3",
      "modelIds": [
        "muse-spark-1.3"
      ],
      "releasedAt": "2026-09-02",
      "stage": "preview",
      "access": [
        "api"
      ],
      "contextTokens": 1048576,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 1.25,
        "outputPerMTok": 4.25,
        "sourceId": "meta-pricing",
        "asOf": "2026-12-13",
        "note": "Meta Model API 标准价。"
      },
      "posture": "多模态模型，面向长程任务与编程，输出价约为 Wonder 的五分之一。",
      "watch": "分开比较输入与输出用量，避免高估长上下文场景下的节省。",
      "benchmarks": {
        "gdpval-aa-v2": {
          "value": 1703.34,
          "sourceId": "benchmark-aa",
          "asOf": "2026-09-10",
          "dateBasis": "observed",
          "variant": "Muse Spark 1.3 (max)"
        },
        "aa-index": {
          "value": 37,
          "sourceId": "benchmark-aa-meta",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Spark 1.3 (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 119,
          "sourceId": "benchmark-aa-meta",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Spark 1.3 (Max)"
        },
        "aa-coding-agent": {
          "value": 36.77,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "Muse Spark 1.3 (Max) / Muse Code",
          "version": "2.1"
        },
        "arena-elo": {
          "value": 1498,
          "rank": 12,
          "variant": "Muse Spark 1.3 (Max)",
          "sourceId": "benchmark-arena-reprint",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "meta-spec",
        "meta-pricing"
      ],
      "contextSourceId": "meta-spec",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "zhipu-glm-5-3-flash",
      "providerId": "zhipu",
      "name": "GLM-5.3 Flash",
      "modelIds": [
        "glm-5.3-flash"
      ],
      "releasedAt": "2026-08-26",
      "stage": "open-weight",
      "access": [
        "api",
        "open-weight"
      ],
      "contextTokens": 1000000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 0.15,
        "outputPerMTok": 0.5,
        "sourceId": "zhipu-pricing",
        "asOf": "2026-12-13",
        "note": "Z.ai 国际站标准价。"
      },
      "posture": "原生多模态模型，每百万输出 tokens 为 $0.50。",
      "watch": "同系列低价版本，适合与同价的 GPT-6 Luna、Claude Haiku 5.5 比较。",
      "benchmarks": {
        "gdpval-aa-v2": {
          "value": 1669.27,
          "sourceId": "benchmark-aa",
          "asOf": "2026-09-10",
          "dateBasis": "observed",
          "variant": "GLM-5.3-Flash"
        },
        "aa-index": {
          "value": 28,
          "sourceId": "benchmark-aa-zai",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.3-Flash (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 59,
          "sourceId": "benchmark-aa-zai",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.3-Flash (Max)"
        },
        "aa-coding-agent": {
          "value": 36.82,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.3-Flash (Max) / ZCode",
          "version": "2.1"
        },
        "arena-elo": {
          "value": 1476,
          "rank": 37,
          "variant": "GLM-5.3-Flash",
          "sourceId": "benchmark-arena",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "zhipu-release"
      ],
      "contextSourceId": "benchmark-aa-zai",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "zhipu-glm-5-3",
      "providerId": "zhipu",
      "name": "GLM-5.3",
      "modelIds": [
        "glm-5.3"
      ],
      "releasedAt": "2026-08-18",
      "stage": "open-weight",
      "access": [
        "api",
        "open-weight"
      ],
      "contextTokens": 1000000,
      "outputTokens": null,
      "priceUsd": {
        "inputPerMTok": 1.4,
        "outputPerMTok": 4.4,
        "sourceId": "zhipu-pricing",
        "asOf": "2026-12-13",
        "note": "Z.ai 国际站标准价。"
      },
      "posture": "上代开放权重型号，标准输入与输出价格和 GLM-5.4 相同。",
      "watch": "编程任务使用 OpenCode 的实测成绩。",
      "benchmarks": {
        "gdpval-aa-v2": {
          "value": 1674.94,
          "sourceId": "benchmark-aa",
          "asOf": "2026-09-10",
          "dateBasis": "observed",
          "variant": "GLM-5.3 (max)"
        },
        "aa-index": {
          "value": 32,
          "sourceId": "benchmark-aa-zai",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.3 (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 86,
          "sourceId": "benchmark-aa-zai",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.3 (Max)"
        },
        "aa-coding-agent": {
          "value": 40.12,
          "sourceId": "benchmark-aa-coding",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GLM-5.3 (Max) / OpenCode",
          "version": "2.1"
        },
        "arena-elo": {
          "value": 1481,
          "rank": 33,
          "variant": "GLM-5.3 (Max)",
          "sourceId": "benchmark-arena-reprint",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "zhipu-release"
      ],
      "contextSourceId": "benchmark-aa-zai",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "deepseek-v4-pro",
      "providerId": "deepseek",
      "name": "DeepSeek V4 Pro 0813",
      "modelIds": [
        "deepseek-v4-pro"
      ],
      "releasedAt": "2026-08-13",
      "stage": "open-weight",
      "access": [
        "api",
        "open-weight"
      ],
      "contextTokens": 1000000,
      "outputTokens": 384000,
      "priceUsd": {
        "inputPerMTok": 1.32,
        "outputPerMTok": 3.96,
        "sourceId": "deepseek-pricing",
        "asOf": "2026-12-13",
        "note": "高峰价。北京时间周一至周五 09–12、14–18 时为高峰，中国法定假日除外。其他时段输入与输出减半。"
      },
      "posture": "V4 Pro 已转正式版，强化 Agent 工作流，并加入原生 Responses API。",
      "watch": "官方 API 仍使用 deepseek-v4-pro。闲时每百万输出 tokens 为 $1.98。",
      "benchmarks": {
        "gdpval-aa-v2": {
          "value": 1493.31,
          "sourceId": "benchmark-aa",
          "asOf": "2026-09-10",
          "dateBasis": "observed",
          "variant": "DeepSeek V4 Pro 0813 (max)"
        },
        "aa-index": {
          "value": 23,
          "sourceId": "benchmark-aa-deepseek",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4 Pro 0813 (Max)",
          "version": "5.0.2"
        },
        "output-speed": {
          "value": 92,
          "sourceId": "benchmark-aa-deepseek",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "DeepSeek V4 Pro 0813 (Max)"
        }
      },
      "sourceRefs": [
        "deepseek-pro-0813"
      ],
      "contextSourceId": "deepseek-pricing",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "openai-gpt-5-6-sol",
      "providerId": "openai",
      "name": "GPT-5.6 Sol",
      "modelIds": [
        "gpt-5.6-sol",
        "gpt-5.6-sol-xhigh"
      ],
      "releasedAt": "2026-07-09",
      "stage": "frontier",
      "access": [
        "api",
        "chat"
      ],
      "contextTokens": 1050000,
      "outputTokens": 128000,
      "priceUsd": {
        "inputPerMTok": 5,
        "outputPerMTok": 30,
        "asOf": "2026-12-13",
        "sourceId": "openai-sol-price",
        "note": "输入超过 272K 时，整次请求输入单价翻倍，输出单价乘 1.5。"
      },
      "posture": "旧版旗舰，七月厂商公布的 SWE-Bench Pro 成绩为 64.6%。",
      "watch": "新版 AA 榜单暂缺 Max 档智力指数，未沿用 9 月评分。",
      "benchmarks": {
        "swebench-pro": {
          "value": 64.6,
          "sourceId": "openai-gpt-56",
          "asOf": "2026-07-09",
          "provenance": "vendor-reported"
        },
        "agent-last-exam": {
          "value": 52.7,
          "sourceId": "openai-gpt-56",
          "asOf": "2026-07-09",
          "provenance": "vendor-reported"
        },
        "terminalbench-vendor": {
          "value": 88.8,
          "sourceId": "openai-gpt-56",
          "asOf": "2026-07-09",
          "provenance": "vendor-reported",
          "variant": "Terminal-Bench 2.1 / provider harness"
        },
        "gdpval-aa-v2": {
          "value": 1624.11,
          "sourceId": "benchmark-aa",
          "asOf": "2026-09-10",
          "dateBasis": "observed",
          "variant": "GPT-5.6 Sol (max)"
        },
        "output-speed": {
          "value": 110,
          "sourceId": "benchmark-aa-openai",
          "asOf": "2026-12-13",
          "dateBasis": "observed",
          "variant": "GPT-5.6 Sol (Max)"
        },
        "arena-elo": {
          "value": 1485,
          "rank": 25,
          "variant": "GPT-5.6 Sol (xHigh)",
          "sourceId": "benchmark-arena-reprint",
          "asOf": "2026-11-22"
        }
      },
      "sourceRefs": [
        "openai-gpt-56",
        "openai-sol-price"
      ],
      "contextSourceId": "openai-sol-price",
      "contextAsOf": "2026-12-13"
    },
    {
      "id": "cohere-command-a-plus",
      "providerId": "cohere",
      "name": "Command A+",
      "modelIds": [
        "command-a-plus-05-2026"
      ],
      "releasedAt": "2026-05-20",
      "stage": "open-weight",
      "access": [
        "open-weight",
        "enterprise"
      ],
      "contextTokens": 128000,
      "outputTokens": 64000,
      "priceUsd": null,
      "posture": "支持图片、文本与 48 种语言，可部署在企业内部。",
      "watch": "限流额度内免费。生产部署无统一按量报价，暂不参加价格比较。",
      "benchmarks": {},
      "sourceRefs": [
        "cohere-command-a-plus"
      ],
      "contextSourceId": "cohere-command-a-plus",
      "contextAsOf": "2026-12-13"
    }
  ],
  "events": [
    {
      "id": "gemini-price-window",
      "date": "2026-12-31",
      "status": "deadline",
      "providerId": "google",
      "label": "Gemini 3.8 Flash 优惠结束",
      "detail": "Google 公布 2027 年元旦起，每百万 tokens 输入从 $0.75 调整到 $1.50，输出从 $3.75 调整到 $7.50。",
      "sourceId": "google-pricing"
    },
    {
      "id": "openai-gpt-6-3-astra-live",
      "date": "2026-12-11",
      "status": "released",
      "providerId": "openai",
      "label": "GPT-6.3 Astra 已发布",
      "detail": "适合跨文件改代码、设计界面和查证资料。可直接读取录音。",
      "sourceId": "openai-changelog"
    },
    {
      "id": "meta-muse-ember-1-1-live",
      "date": "2026-12-08",
      "status": "released",
      "providerId": "meta",
      "label": "Muse Ember 1.1 已发布",
      "detail": "适合大批量文档和图像处理，可作为子任务模型。",
      "sourceId": "meta-ember"
    },
    {
      "id": "qwen4-35b-a3b-live",
      "date": "2026-12-04",
      "status": "released",
      "providerId": "qwen",
      "label": "Qwen4-35B-A3B 已发布",
      "detail": "开放权重，350 亿参数中每次推理激活约 30 亿。支持图片、视频和长文档。",
      "sourceId": "qwen-changelog"
    },
    {
      "id": "minimax-m4-live",
      "date": "2026-12-04",
      "status": "released",
      "providerId": "minimax",
      "label": "MiniMax M4 已发布",
      "detail": "支持图像、文本和百万上下文。发布公告提到开放权重计划，暂按 API 版收录。",
      "sourceId": "minimax-m4"
    },
    {
      "id": "amazon-ergo-live",
      "date": "2026-12-01",
      "status": "released",
      "providerId": "amazon",
      "label": "Amazon Ergo 已发布",
      "detail": "开放权重，面向长时间的编程与专业任务。",
      "sourceId": "amazon-ergo"
    },
    {
      "id": "zhipu-glm-5-4-live",
      "date": "2026-11-23",
      "status": "released",
      "providerId": "zhipu",
      "label": "GLM-5.4 已发布",
      "detail": "GLM 首款采用循环 Transformer 架构的旗舰型号，保持与 5.3 相同的 API 价格。",
      "sourceId": "zhipu-54"
    },
    {
      "id": "google-gemini-4-neon-live",
      "date": "2026-11-18",
      "status": "released",
      "providerId": "google",
      "label": "Gemini 4 Neon 已发布",
      "detail": "支持四档思考强度，可处理长文档与复杂编程任务。",
      "sourceId": "google-changelog"
    },
    {
      "id": "openai-gpt-6-2-sol-live",
      "date": "2026-11-17",
      "status": "released",
      "providerId": "openai",
      "label": "GPT-6.2 Sol 已发布",
      "detail": "适合日常写代码和调用工具，标准输出价是 6.3 Astra 的四分之一。",
      "sourceId": "openai-changelog"
    },
    {
      "id": "qwen4-max-live",
      "date": "2026-11-16",
      "status": "released",
      "providerId": "qwen",
      "label": "Qwen4-Max 已发布",
      "detail": "支持文本、图片和视频。11 月 25 日起预览版请求转到正式版，按正式版计费。",
      "sourceId": "qwen4-max"
    },
    {
      "id": "google-gemini-4-hydrogen-live",
      "date": "2026-11-12",
      "status": "released",
      "providerId": "google",
      "label": "Gemini 4 Hydrogen 已发布",
      "detail": "适合日常写代码和执行多步任务，也提供免费额度。",
      "sourceId": "google-changelog"
    },
    {
      "id": "google-gemini-4-carbon-live",
      "date": "2026-11-10",
      "status": "released",
      "providerId": "google",
      "label": "Gemini 4 Carbon 已发布",
      "detail": "适合复杂软件工程、数学推理和科学问题。",
      "sourceId": "google-changelog"
    },
    {
      "id": "anthropic-claude-fable-5-2-live",
      "date": "2026-11-09",
      "status": "released",
      "providerId": "anthropic",
      "label": "Claude Fable 5.2 已发布",
      "detail": "适合持续多轮推理、拆解和执行复杂任务。",
      "sourceId": "anthropic-releases"
    },
    {
      "id": "ling-3-2-flash-live",
      "date": "2026-11-05",
      "status": "released",
      "providerId": "ling",
      "label": "Ling 3.2 Flash 已发布",
      "detail": "支持图片、文本和视频，已开放权重。发布日期按百灵 API 首发日记录。",
      "sourceId": "ling-changelog"
    },
    {
      "id": "mistral-large-4-live",
      "date": "2026-10-29",
      "status": "released",
      "providerId": "mistral",
      "label": "Mistral Large 4 已发布",
      "detail": "10 月 6 日开放预览，29 日发布正式版。上下文从 Medium 3.5 的 256K 扩展到 1M。",
      "sourceId": "mistral-large-4"
    },
    {
      "id": "openai-gpt-6-1-terra-live",
      "date": "2026-10-26",
      "status": "released",
      "providerId": "openai",
      "label": "GPT-6.1 Terra 已发布",
      "detail": "能读技术图纸、匹配商品照片和操作屏幕。",
      "sourceId": "openai-changelog"
    },
    {
      "id": "moonshot-kimi-k3-1-pro-live",
      "date": "2026-10-24",
      "status": "released",
      "providerId": "moonshot",
      "label": "Kimi K3.1 Pro 已发布",
      "detail": "K3 的后训练版本，支持看图和长任务。每百万输出 tokens 从 K3 的 $15 降至 $10。",
      "sourceId": "kimi-31-pro"
    },
    {
      "id": "deepseek-v4-1-flash-1017-live",
      "date": "2026-10-17",
      "status": "released",
      "providerId": "deepseek",
      "label": "DeepSeek V4.1 Flash 1017 已发布",
      "detail": "旧版 Flash 请求已转到 1017，支持图像输入。每百万输出 tokens 高峰 $1.20，闲时 $0.60。",
      "sourceId": "deepseek-v4-flash"
    },
    {
      "id": "meta-muse-wonder-live",
      "date": "2026-10-12",
      "status": "released",
      "providerId": "meta",
      "label": "Muse Wonder 已发布",
      "detail": "可规划多步任务、调用多个工具和分派子任务。",
      "sourceId": "meta-wonder"
    },
    {
      "id": "anthropic-claude-haiku-5-5-live",
      "date": "2026-10-07",
      "status": "released",
      "providerId": "anthropic",
      "label": "Claude Haiku 5.5 已发布",
      "detail": "适合短请求分类、字段提取和请求分流。",
      "sourceId": "anthropic-releases"
    },
    {
      "id": "anthropic-claude-sonnet-5-5-live",
      "date": "2026-09-28",
      "status": "released",
      "providerId": "anthropic",
      "label": "Claude Sonnet 5.5 已发布",
      "detail": "适合日常编程和工具调用，标准输出价为 Opus 5.5 的一半。",
      "sourceId": "anthropic-releases"
    },
    {
      "id": "openai-gpt-6-luna-live",
      "date": "2026-09-22",
      "status": "released",
      "providerId": "openai",
      "label": "GPT-6 Luna 已发布",
      "detail": "适合批量分类、提取字段和处理固定格式的请求。",
      "sourceId": "openai-changelog"
    },
    {
      "id": "anthropic-claude-opus-5-5-live",
      "date": "2026-09-22",
      "status": "released",
      "providerId": "anthropic",
      "label": "Claude Opus 5.5 已发布",
      "detail": "适合长时间的代码修改和知识工作，支持自适应思考。",
      "sourceId": "anthropic-releases"
    },
    {
      "id": "xai-grok-4-7-live",
      "date": "2026-09-21",
      "status": "released",
      "providerId": "xai",
      "label": "Grok 4.7 已发布",
      "detail": "支持文字、图片和工具调用，提供四档思考强度。",
      "sourceId": "xai-releases"
    }
  ],
  "sources": [
    {
      "id": "openai-gpt-56",
      "providerId": "openai",
      "sourceType": "provider",
      "label": "OpenAI GPT-5.6",
      "url": "https://openai.com/index/gpt-5-6/",
      "official": true,
      "watch": [
        "gpt-5.6",
        "gpt-5.6-sol",
        "swe-bench pro"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "gpt-5.6",
        "gpt-5.6-sol",
        "swe-bench pro"
      ],
      "sha256": "c1af1685a58d49a8932477578ab5d0702d911bc1e31cad069503d6c31ce110b9",
      "foundSignals": [
        "gpt-5.6",
        "gpt-5.6-sol",
        "swe-bench pro"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "deepseek-v4-flash",
      "providerId": "deepseek",
      "sourceType": "provider",
      "label": "DeepSeek · 模型更新",
      "url": "https://api-docs.deepseek.com/updates/",
      "official": true,
      "watch": [
        "deepseek-v4.1-flash",
        "1017",
        "0813"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "deepseek-v4.1-flash",
        "1017",
        "0813"
      ],
      "sha256": "cd7fc178aba680eae21fecb434a50cea5f94884e1b8a5361229fd00930e9b044",
      "foundSignals": [
        "deepseek-v4.1-flash",
        "1017",
        "0813"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "cohere-command-a-plus",
      "providerId": "cohere",
      "sourceType": "provider",
      "label": "Cohere Command A+",
      "url": "https://docs.cohere.com/docs/command-a-plus",
      "official": true,
      "watch": [
        "command a+",
        "command-a-plus",
        "apache 2.0"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "command a+",
        "command-a-plus",
        "apache 2.0"
      ],
      "sha256": "f3b920257d8b1a07d6c9683929ad419e092eff623936a60d588a4a4db106b619",
      "foundSignals": [
        "command a+",
        "command-a-plus",
        "apache 2.0"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "benchmark-aa",
      "providerId": null,
      "sourceType": "benchmark",
      "label": "Artificial Analysis · 智力 v5.0.2",
      "url": "https://artificialanalysis.ai/models",
      "official": false,
      "watch": [
        "v5.0.2",
        "gpt-6.3-astra",
        "fable-5.2"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "v5.0.2",
        "gpt-6.3-astra",
        "fable-5.2"
      ],
      "sha256": "817a0103fd56a98bb90ab01ca256b7c0d2323f226f96b7ed6e7958b1a64041d5",
      "foundSignals": [
        "v5.0.2",
        "gpt-6.3-astra",
        "fable-5.2"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": {
        "detectedAt": "2026-12-03T21:29:38.836Z",
        "added": [
          "v4.3"
        ],
        "removed": []
      },
      "error": ""
    },
    {
      "id": "benchmark-aa-coding",
      "providerId": null,
      "sourceType": "benchmark",
      "label": "AA Coding Agent Index v2.1",
      "url": "https://artificialanalysis.ai/agents/coding-agents",
      "official": false,
      "watch": [
        "coding agent index",
        "frontiercode",
        "terminal-bench",
        "swe-atlas"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "coding agent index",
        "frontiercode",
        "terminal-bench",
        "swe-atlas"
      ],
      "sha256": "ac16b2ce5c39563331056e4cce3592d2bb94dec6d7d8342853c40cb24c5409cd",
      "foundSignals": [
        "coding agent index",
        "frontiercode",
        "terminal-bench",
        "swe-atlas"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": {
        "detectedAt": "2026-10-23T00:36:51.264Z",
        "added": [],
        "removed": [
          "deepswe"
        ]
      },
      "error": ""
    },
    {
      "id": "benchmark-aa-gdpval",
      "providerId": null,
      "sourceType": "benchmark",
      "label": "GDPval-AA v2",
      "url": "https://artificialanalysis.ai/evaluations/gdpval-aa",
      "official": false,
      "watch": [
        "gdpval-aa v2",
        "agentic real-world work",
        "elo"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "gdpval-aa v2",
        "agentic real-world work",
        "elo"
      ],
      "sha256": "1119a867a4ce187cd91f101f27c91ffdd390284dbc8c705ad184a97ae929c59b",
      "foundSignals": [
        "gdpval-aa v2",
        "elo"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "benchmark-aa-briefcase",
      "providerId": null,
      "sourceType": "benchmark",
      "label": "AA-Briefcase",
      "url": "https://artificialanalysis.ai/evaluations/aa-briefcase",
      "official": false,
      "watch": [
        "aa-briefcase",
        "agentic knowledge work",
        "elo"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "aa-briefcase",
        "agentic knowledge work",
        "elo"
      ],
      "sha256": "89886716c1ebedbcfa744361515df538d104bc991999e917fba78d5dc4486e4e",
      "foundSignals": [
        "aa-briefcase",
        "agentic knowledge work",
        "elo"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "benchmark-arena",
      "providerId": null,
      "sourceType": "benchmark",
      "label": "Arena · 文字偏好榜",
      "url": "https://arena.ai/leaderboard/chat/text",
      "official": false,
      "watch": [
        "leaderboard",
        "Gemini 4 Carbon",
        "Claude Fable 5.2"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": false,
      "lastSuccessAt": null,
      "lastSuccessfulWatch": [],
      "sha256": "",
      "foundSignals": [],
      "changed": false,
      "lastChangedAt": null,
      "signalChange": null,
      "error": "HTTP 403 Forbidden"
    },
    {
      "id": "benchmark-swe",
      "providerId": null,
      "sourceType": "benchmark",
      "label": "SWE-bench",
      "url": "https://www.swebench.com/",
      "official": false,
      "watch": [
        "swe-bench",
        "verified",
        "pro"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "swe-bench",
        "verified",
        "pro"
      ],
      "sha256": "c862011a4ee1d1a7199fad6ca0905fa5c64f58216f7217ac1eddf37f28788433",
      "foundSignals": [
        "swe-bench",
        "verified",
        "pro"
      ],
      "changed": false,
      "lastChangedAt": "2026-12-10T10:19:54.934Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "benchmark-ale",
      "providerId": null,
      "sourceType": "benchmark",
      "label": "Agents Last Exam",
      "url": "https://agents-last-exam.org/",
      "official": false,
      "watch": [
        "agents last exam",
        "leaderboard",
        "agent"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "agents last exam",
        "leaderboard",
        "agent"
      ],
      "sha256": "991a637ba175e475940a7f9283c56494cede46a5b47c01256c29fc4418c3b124",
      "foundSignals": [
        "agents last exam",
        "leaderboard",
        "agent"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "anthropic-pricing",
      "providerId": "anthropic",
      "sourceType": "provider",
      "label": "Claude · 官方价格",
      "url": "https://platform.claude.com/docs/en/about-claude/pricing",
      "official": true,
      "watch": [
        "fable 5.2",
        "sonnet 5.5",
        "haiku 5.5"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "fable 5.2",
        "sonnet 5.5",
        "haiku 5.5"
      ],
      "sha256": "5ea9d6bba82dadb697fb5082f4be5a00910ce394d648e3906623dcfa05f60db1",
      "foundSignals": [
        "fable 5.2",
        "sonnet 5.5",
        "haiku 5.5"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": {
        "detectedAt": "2026-09-11T00:05:07.821Z",
        "added": [
          "fable 5.1",
          "sonnet 5",
          "standard price"
        ],
        "removed": []
      },
      "error": ""
    },
    {
      "id": "google-gemini-38",
      "providerId": "google",
      "sourceType": "provider",
      "label": "Gemini 3.8 Flash · 模型规格",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash",
      "official": true,
      "watch": [
        "gemini-3.8-flash",
        "1,048,576"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": false,
      "lastSuccessAt": null,
      "lastSuccessfulWatch": [],
      "sha256": "",
      "foundSignals": [],
      "changed": false,
      "lastChangedAt": null,
      "signalChange": null,
      "error": "fetch failed"
    },
    {
      "id": "deepseek-pricing",
      "providerId": "deepseek",
      "sourceType": "provider",
      "label": "DeepSeek · 峰谷价格与版本",
      "url": "https://api-docs.deepseek.com/quick_start/pricing/",
      "official": true,
      "watch": [
        "0813",
        "1017",
        "peak"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "0813",
        "1017",
        "peak"
      ],
      "sha256": "010e213044832f0eda419b594529e3e6562dc0751e433dee488c6f658c069ae2",
      "foundSignals": [
        "0813",
        "peak"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": {
        "detectedAt": "2026-12-15T15:59:30.152Z",
        "added": [],
        "removed": [
          "1017"
        ]
      },
      "error": ""
    },
    {
      "id": "deepseek-pro-0813",
      "providerId": "deepseek",
      "sourceType": "provider",
      "label": "DeepSeek V4 Pro 0813 · 正式版发布",
      "url": "https://api-docs.deepseek.com/news/news260813/",
      "official": true,
      "watch": [
        "v4-pro",
        "off-peak"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "v4-pro",
        "off-peak"
      ],
      "sha256": "725b0b3c3146ed976c66265c6bf252d124a71843494598d40732ec54213a4ddd",
      "foundSignals": [
        "v4-pro",
        "off-peak"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "kimi-pricing",
      "providerId": "moonshot",
      "sourceType": "provider",
      "label": "Kimi · 官方 API 价格",
      "url": "https://platform.kimi.ai/",
      "official": true,
      "watch": [
        "kimi k3.1 pro",
        "highspeed"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "kimi k3.1 pro",
        "highspeed"
      ],
      "sha256": "2bd62390be955c80c490cce886e1f3d829f42efdf85731a84903caa2c28455eb",
      "foundSignals": [
        "kimi k3.1 pro",
        "highspeed"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "zhipu-release",
      "providerId": "zhipu",
      "sourceType": "provider",
      "label": "GLM-5.3 / Flash · 发布记录",
      "url": "https://docs.z.ai/release-notes/new-released",
      "official": true,
      "watch": [
        "glm-5.3",
        "glm-5.3-flash"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "glm-5.3",
        "glm-5.3-flash"
      ],
      "sha256": "809541a61f9010dcd475e1f9bd20b0b2770ec9bb0f8876a6c30b07c805029671",
      "foundSignals": [
        "glm-5.3",
        "glm-5.3-flash"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "zhipu-pricing",
      "providerId": "zhipu",
      "sourceType": "provider",
      "label": "Z.ai · 官方价格",
      "url": "https://docs.z.ai/guides/overview/pricing",
      "official": true,
      "watch": [
        "glm-5.4",
        "glm-5.3-flash"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "glm-5.4",
        "glm-5.3-flash"
      ],
      "sha256": "2f54f1a68d64b112c6e3dd908963b96d9f2efcf5bada7412c756f1d6ae6a0fda",
      "foundSignals": [
        "glm-5.4",
        "glm-5.3-flash"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "openai-changelog",
      "providerId": "openai",
      "sourceType": "provider",
      "label": "OpenAI · API 发布日志",
      "url": "https://developers.openai.com/api/docs/changelog",
      "official": true,
      "watch": [
        "GPT-6.3 Astra",
        "GPT-6.2 Sol",
        "GPT-6.1 Terra",
        "GPT-6 Luna"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "GPT-6.3 Astra",
        "GPT-6.2 Sol",
        "GPT-6.1 Terra",
        "GPT-6 Luna"
      ],
      "sha256": "870576d96a4984e9aaba07c81ab1d2bef3751b21eec7eef0561ceaa5603282b2",
      "foundSignals": [
        "GPT-6.3 Astra",
        "GPT-6.2 Sol",
        "GPT-6.1 Terra",
        "GPT-6 Luna"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "openai-gpt-6-3-astra",
      "providerId": "openai",
      "sourceType": "provider",
      "label": "GPT-6.3 Astra · 规格与价格",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
      "official": true,
      "watch": [
        "gpt-6.3-astra",
        "1,050,000"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "gpt-6.3-astra",
        "1,050,000"
      ],
      "sha256": "ff768109f55d011f0eb012e9cacfc544a51022974ca4a2de40cb5467d340153e",
      "foundSignals": [
        "gpt-6.3-astra",
        "1,050,000"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "openai-gpt-6-2-sol",
      "providerId": "openai",
      "sourceType": "provider",
      "label": "GPT-6.2 Sol · 规格与价格",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-sol",
      "official": true,
      "watch": [
        "gpt-6.2-sol",
        "1,050,000"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "gpt-6.2-sol",
        "1,050,000"
      ],
      "sha256": "af1f816c549d5db21ce448ebb36b722da9499a14edaee0308f12021714c89e99",
      "foundSignals": [
        "gpt-6.2-sol",
        "1,050,000"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "openai-gpt-6-1-terra",
      "providerId": "openai",
      "sourceType": "provider",
      "label": "GPT-6.1 Terra · 规格与价格",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.1-terra",
      "official": true,
      "watch": [
        "gpt-6.1-terra",
        "1,050,000"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "gpt-6.1-terra",
        "1,050,000"
      ],
      "sha256": "cd203b52dd061bd4dc96697de0e0ef46c43f03ee0ef024cb89d603b8eafd6357",
      "foundSignals": [
        "gpt-6.1-terra",
        "1,050,000"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "openai-gpt-6-luna",
      "providerId": "openai",
      "sourceType": "provider",
      "label": "GPT-6 Luna · 规格与价格",
      "url": "https://developers.openai.com/api/docs/models/gpt-6-luna",
      "official": true,
      "watch": [
        "gpt-6-luna",
        "1,050,000"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "gpt-6-luna",
        "1,050,000"
      ],
      "sha256": "7a9458576859a24a7f81d898c81c602cff028a8c6af75baa6f9292ad6c7f5c3c",
      "foundSignals": [
        "gpt-6-luna",
        "1,050,000"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "anthropic-releases",
      "providerId": "anthropic",
      "sourceType": "provider",
      "label": "Anthropic · Claude 发布日志",
      "url": "https://platform.claude.com/docs/en/release-notes/overview",
      "official": true,
      "watch": [
        "Fable 5.2",
        "Opus 5.5",
        "Haiku 5.5",
        "Sonnet 5.5"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Fable 5.2",
        "Opus 5.5",
        "Haiku 5.5",
        "Sonnet 5.5"
      ],
      "sha256": "ff7bdc6f3734222e442eb2d348b2d4f58cd2e41fdf6d576d563f830690a283a1",
      "foundSignals": [
        "Fable 5.2",
        "Opus 5.5",
        "Haiku 5.5",
        "Sonnet 5.5"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "anthropic-models",
      "providerId": "anthropic",
      "sourceType": "provider",
      "label": "Claude · 型号与规格",
      "url": "https://platform.claude.com/docs/en/models/overview",
      "official": true,
      "watch": [
        "Fable 5.2",
        "Haiku 5.5"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Fable 5.2",
        "Haiku 5.5"
      ],
      "sha256": "15894e46f5ea8a7a460deef28d4902a3ca213d4899bd28ac3c90eea029fe63bf",
      "foundSignals": [
        "Fable 5.2",
        "Haiku 5.5"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "google-changelog",
      "providerId": "google",
      "sourceType": "provider",
      "label": "Google · Gemini 发布日志",
      "url": "https://ai.google.dev/gemini-api/docs/changelog",
      "official": true,
      "watch": [
        "Gemini 4 Neon",
        "Gemini 4 Carbon",
        "Gemini 4 Hydrogen"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": false,
      "lastSuccessAt": null,
      "lastSuccessfulWatch": [],
      "sha256": "",
      "foundSignals": [],
      "changed": false,
      "lastChangedAt": null,
      "signalChange": null,
      "error": "fetch failed"
    },
    {
      "id": "google-gemini-4-neon",
      "providerId": "google",
      "sourceType": "provider",
      "label": "Gemini 4 Neon · 规格与价格",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-4-neon",
      "official": true,
      "watch": [
        "gemini-4-neon",
        "1,048,576"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": false,
      "lastSuccessAt": null,
      "lastSuccessfulWatch": [],
      "sha256": "",
      "foundSignals": [],
      "changed": false,
      "lastChangedAt": null,
      "signalChange": null,
      "error": "fetch failed"
    },
    {
      "id": "google-gemini-4-carbon",
      "providerId": "google",
      "sourceType": "provider",
      "label": "Gemini 4 Carbon · 规格与价格",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-4-carbon",
      "official": true,
      "watch": [
        "gemini-4-carbon",
        "1,048,576"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": false,
      "lastSuccessAt": null,
      "lastSuccessfulWatch": [],
      "sha256": "",
      "foundSignals": [],
      "changed": false,
      "lastChangedAt": null,
      "signalChange": null,
      "error": "fetch failed"
    },
    {
      "id": "google-gemini-4-hydrogen",
      "providerId": "google",
      "sourceType": "provider",
      "label": "Gemini 4 Hydrogen · 规格与价格",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-4-hydrogen",
      "official": true,
      "watch": [
        "gemini-4-hydrogen",
        "1,048,576"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": false,
      "lastSuccessAt": null,
      "lastSuccessfulWatch": [],
      "sha256": "",
      "foundSignals": [],
      "changed": false,
      "lastChangedAt": null,
      "signalChange": null,
      "error": "fetch failed"
    },
    {
      "id": "xai-releases",
      "providerId": "xai",
      "sourceType": "provider",
      "label": "xAI · API 发布日志",
      "url": "https://docs.x.ai/developers/release-notes",
      "official": true,
      "watch": [
        "grok-4.7",
        "500k"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": false,
      "lastSuccessAt": null,
      "lastSuccessfulWatch": [],
      "sha256": "",
      "foundSignals": [],
      "changed": false,
      "lastChangedAt": null,
      "signalChange": null,
      "error": "fetch failed"
    },
    {
      "id": "meta-pricing",
      "providerId": "meta",
      "sourceType": "provider",
      "label": "Meta · Muse API 价格",
      "url": "https://dev.meta.ai/docs/pricing-rate-limits",
      "official": true,
      "watch": [
        "muse-wonder-1.0",
        "muse-ember-1.1"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "muse-wonder-1.0",
        "muse-ember-1.1"
      ],
      "sha256": "8a1a6bac1550f1e33b88f9c38cbaa611fe123d6d629556a55f8d1b611c80ab56",
      "foundSignals": [
        "muse-wonder-1.0",
        "muse-ember-1.1"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "meta-spec",
      "providerId": "meta",
      "sourceType": "provider",
      "label": "Meta · Model API 规格",
      "url": "https://dev.meta.ai/docs/overview",
      "official": true,
      "watch": [
        "1,048,576",
        "muse-ember-1.1"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "1,048,576",
        "muse-ember-1.1"
      ],
      "sha256": "73b33aeb21260afaf0cffe54a953795bab276eac1e33258c38f7c81db4f1546d",
      "foundSignals": [
        "1,048,576",
        "muse-ember-1.1"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "meta-wonder",
      "providerId": "meta",
      "sourceType": "provider",
      "label": "Meta · Muse Wonder 发布",
      "url": "https://research.meta.ai/blog/muse-wonder",
      "official": true,
      "watch": [
        "Muse Wonder",
        "Muse Code"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Muse Wonder",
        "Muse Code"
      ],
      "sha256": "78056d8a5bb206fda9f1349af2405948fbc2bc55a1b81068c6b4c6db009b4554",
      "foundSignals": [
        "Muse Wonder",
        "Muse Code"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "meta-ember",
      "providerId": "meta",
      "sourceType": "provider",
      "label": "Meta · Muse Ember 1.1 发布",
      "url": "https://research.meta.ai/blog/muse-ember-1-1",
      "official": true,
      "watch": [
        "Muse Ember 1.1"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Muse Ember 1.1"
      ],
      "sha256": "276b1084e690f8d05ce7c7859e9a6124e1fe3d623b86af048fe7dde5f7fc6d49",
      "foundSignals": [
        "Muse Ember 1.1"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "meta-ember-intro",
      "providerId": "meta",
      "sourceType": "provider",
      "label": "Meta · Muse Ember 1.1 首发优惠",
      "url": "https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1",
      "official": true,
      "watch": [
        "Muse Ember 1.1",
        "$0.35"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Muse Ember 1.1",
        "$0.35"
      ],
      "sha256": "22715b67111a2f7cd6c5e758c2d705b40237b2a6ab0b19f8aa2e0428e78b24a8",
      "foundSignals": [
        "Muse Ember 1.1",
        "$0.35"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "meta-wonder-spec",
      "providerId": "meta",
      "sourceType": "provider",
      "label": "Meta · Muse Wonder 与 Full 规格",
      "url": "https://dev.meta.ai/models/muse-wonder",
      "official": true,
      "watch": [
        "muse-wonder-full-1.0",
        "Muse Code"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "muse-wonder-full-1.0",
        "Muse Code"
      ],
      "sha256": "ee1677b36d03b13dbe7bfac8ce96df0932b049dc671c66863af90332327ca11f",
      "foundSignals": [
        "muse-wonder-full-1.0",
        "Muse Code"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "amazon-ergo",
      "providerId": "amazon",
      "sourceType": "provider",
      "label": "Amazon Bedrock · Ergo 1.0 型号卡",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html",
      "official": true,
      "watch": [
        "amazon.ergo-1.0",
        "December 1, 2026"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "amazon.ergo-1.0",
        "December 1, 2026"
      ],
      "sha256": "e9859464129fec885326281f98bca193daa0d04a3e820e1001d428602d4a98fe",
      "foundSignals": [
        "amazon.ergo-1.0",
        "December 1, 2026"
      ],
      "changed": false,
      "lastChangedAt": "2026-12-15T15:59:30.152Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "qwen4-max",
      "providerId": "qwen",
      "sourceType": "provider",
      "label": "Qwen4-Max · 发布",
      "url": "https://qwen.ai/blog/qwen4-max",
      "official": true,
      "watch": [
        "Qwen4-Max"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Qwen4-Max"
      ],
      "sha256": "93aed22bba6b5a5e0b55c25a4b0881c40790a61714ff8de19cc3918cc5fd6c48",
      "foundSignals": [],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "qwen4-max-price",
      "providerId": "qwen",
      "sourceType": "provider",
      "label": "Qwen4-Max · 价格与规格",
      "url": "https://www.qwencloud.com/models/qwen4-max",
      "official": true,
      "watch": [
        "qwen4-max",
        "$4.5"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "qwen4-max",
        "$4.5"
      ],
      "sha256": "094d7dcc4c66925876be1aed0fadb9c65c05c3280b0530585be28bacf798ea01",
      "foundSignals": [
        "qwen4-max"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "qwen4-small",
      "providerId": "qwen",
      "sourceType": "provider",
      "label": "Qwen4-35B-A3B · 价格与规格",
      "url": "https://www.qwencloud.com/models/qwen4-35b-a3b",
      "official": true,
      "watch": [
        "qwen4-35b-a3b",
        "$0.36"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "qwen4-35b-a3b",
        "$0.36"
      ],
      "sha256": "c4bfb22d35474983b0affea18cb9f2cf6b9add59cd914b9ff409362a099df215",
      "foundSignals": [
        "qwen4-35b-a3b"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "qwen-changelog",
      "providerId": "qwen",
      "sourceType": "provider",
      "label": "QwenCloud · 模型发布",
      "url": "https://docs.qwencloud.com/changelog/models",
      "official": true,
      "watch": [
        "qwen4-max",
        "qwen4-35b-a3b"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "qwen4-max",
        "qwen4-35b-a3b"
      ],
      "sha256": "26f1a9b134d961c583af98954e544d29af00a5263227047a2ddc5576e37f15fa",
      "foundSignals": [
        "qwen4-max",
        "qwen4-35b-a3b"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "zhipu-54",
      "providerId": "zhipu",
      "sourceType": "provider",
      "label": "GLM-5.4 · 发布",
      "url": "https://z.ai/blog/glm-5.4?lang=en",
      "official": true,
      "watch": [
        "GLM-5.4",
        "Open Weights"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "GLM-5.4",
        "Open Weights"
      ],
      "sha256": "1ccab50ac94ace8c7d2ca78dbb192b85ff08ed65e8593d5ff815c35c810ef5e8",
      "foundSignals": [
        "GLM-5.4"
      ],
      "changed": false,
      "lastChangedAt": null,
      "signalChange": null,
      "error": ""
    },
    {
      "id": "kimi-31-pro",
      "providerId": "moonshot",
      "sourceType": "provider",
      "label": "Kimi K3.1 Pro · 发布",
      "url": "https://www.kimi.com/news/kimi-k3-1-pro",
      "official": true,
      "watch": [
        "Kimi K3.1 Pro"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Kimi K3.1 Pro"
      ],
      "sha256": "9eebe53227c83c41d92ed6c4b1b9404e9370a3bdc1997332b0dff86eb6dd6e26",
      "foundSignals": [
        "Kimi K3.1 Pro"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "kimi-31-weights",
      "providerId": "moonshot",
      "sourceType": "provider",
      "label": "Kimi K3.1 Pro · 权重与规格",
      "url": "https://huggingface.co/moonshotai/Kimi-K3.1-Pro",
      "official": true,
      "watch": [
        "1048576",
        "Kimi-K3.1-Pro"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "1048576",
        "Kimi-K3.1-Pro"
      ],
      "sha256": "8fd033f1c0825cd8f8fc45bbed1585bcdd5f94d81d916edda23fc5bcaca3cd6c",
      "foundSignals": [
        "1048576",
        "Kimi-K3.1-Pro"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "mistral-large-4",
      "providerId": "mistral",
      "sourceType": "provider",
      "label": "Mistral Large 4 · 正式版",
      "url": "https://legal.mistral.ai/ai-governance/models/mistral-large-4/",
      "official": true,
      "watch": [
        "October 29",
        "Active"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "October 29",
        "Active"
      ],
      "sha256": "89820525dce1e2d6cd8b825c3023b014d6cd40a6ef9ccf779e587bd39846502a",
      "foundSignals": [
        "October 29",
        "Active"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "mistral-large-4-price",
      "providerId": "mistral",
      "sourceType": "provider",
      "label": "Mistral Large 4 · 价格与规格",
      "url": "https://docs.mistral.ai/models/mistral-large-4-0",
      "official": true,
      "watch": [
        "mistral-large-4-0",
        "Open-Weight"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "mistral-large-4-0",
        "Open-Weight"
      ],
      "sha256": "25a5dd607772240cccfec68245034324880bd9c98f54e3fcea3ca47e92256e46",
      "foundSignals": [
        "mistral-large-4-0",
        "Open-Weight"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "minimax-m4",
      "providerId": "minimax",
      "sourceType": "provider",
      "label": "MiniMax M4 · 发布与价格",
      "url": "https://www.minimax.io/blog/m4",
      "official": true,
      "watch": [
        "M4",
        "$3.10"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "M4",
        "$3.10"
      ],
      "sha256": "d4dccb1adb8fda783bd07d262deded232c595c0bd7e574a33d9115045c42c09b",
      "foundSignals": [
        "M4",
        "$3.10"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "minimax-pricing",
      "providerId": "minimax",
      "sourceType": "provider",
      "label": "MiniMax · API 定价",
      "url": "https://platform.minimax.io/docs/pricing/overview",
      "official": true,
      "watch": [
        "MiniMax-M4",
        "$3.10"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "MiniMax-M4",
        "$3.10"
      ],
      "sha256": "876fae4b7206fad87e9ecdc897e8daa35532a06b6a7336ce8ab0662b7ad5e87e",
      "foundSignals": [
        "MiniMax-M4",
        "$3.10"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "ling-changelog",
      "providerId": "ling",
      "sourceType": "provider",
      "label": "蚂蚁百灵 · 模型发布",
      "url": "https://developer.ant-ling.com/en/docs/getting-started/changelog",
      "official": true,
      "watch": [
        "Ling-3.2-flash",
        "Ling-3.2-air"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Ling-3.2-flash",
        "Ling-3.2-air"
      ],
      "sha256": "e7978724224d08805f09d61e8e4ac14ac5e4f094bfe2529170f475600dff1ed8",
      "foundSignals": [
        "Ling-3.2-flash",
        "Ling-3.2-air"
      ],
      "changed": false,
      "lastChangedAt": "2026-12-16T09:48:11.759Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "ling-price",
      "providerId": "ling",
      "sourceType": "provider",
      "label": "蚂蚁百灵 · 直连与第三方定价",
      "url": "https://developer.ant-ling.com/en/docs/models/price",
      "official": true,
      "watch": [
        "Ling-3.2-flash",
        "$0.90"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Ling-3.2-flash",
        "$0.90"
      ],
      "sha256": "81e591b3924545425db14e2e61e18b7fce684fd8b28470eed5e6b06b0782f1b9",
      "foundSignals": [
        "Ling-3.2-flash",
        "$0.90"
      ],
      "changed": false,
      "lastChangedAt": "2026-12-16T09:48:11.759Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "ling-weights",
      "providerId": "ling",
      "sourceType": "provider",
      "label": "Ling 3.2 Flash · 开放权重",
      "url": "https://huggingface.co/inclusionAI/Ling-3.2-flash",
      "official": true,
      "watch": [
        "Ling-3.2-flash",
        "mit"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Ling-3.2-flash",
        "mit"
      ],
      "sha256": "fd9208c31c5198421996b10ff127e52b163f523312bc3d83f12e823f9739b568",
      "foundSignals": [
        "Ling-3.2-flash",
        "mit"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "benchmark-arena-reprint",
      "sourceType": "benchmark",
      "providerId": null,
      "label": "AI Rank · Arena 转载（12 月 7 日）",
      "url": "https://airanks.app/models/top-rated",
      "official": false,
      "watch": [
        "Gemini 4 Carbon",
        "Claude Fable 5.2"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "Gemini 4 Carbon",
        "Claude Fable 5.2"
      ],
      "sha256": "bd31c19d4d90456e06ac3cd5e51ab90b1eb9e536e6cc907a4d560cd830b72c66",
      "foundSignals": [
        "Gemini 4 Carbon",
        "Claude Fable 5.2"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "openai-sol-price",
      "sourceType": "provider",
      "providerId": "openai",
      "label": "GPT-5.6 Sol · 规格与价格",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.6-sol",
      "official": true,
      "watch": [
        "gpt-5.6-sol",
        "$30.00"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "gpt-5.6-sol",
        "$30.00"
      ],
      "sha256": "76cb9e7db19e5b593b7ef19e676d2fb9488cfe85ee8b56167b80641bf856a1b7",
      "foundSignals": [
        "gpt-5.6-sol",
        "$30.00"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "google-pricing",
      "sourceType": "provider",
      "providerId": "google",
      "label": "Gemini · API 价格",
      "url": "https://ai.google.dev/gemini-api/docs/pricing",
      "official": true,
      "watch": [
        "Gemini 3.8 Flash",
        "2027"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": false,
      "lastSuccessAt": null,
      "lastSuccessfulWatch": [],
      "sha256": "",
      "foundSignals": [],
      "changed": false,
      "lastChangedAt": null,
      "signalChange": null,
      "error": "fetch failed"
    },
    {
      "id": "benchmark-aa-openai",
      "sourceType": "benchmark",
      "providerId": null,
      "label": "AA · OpenAI 厂商榜",
      "url": "https://artificialanalysis.ai/models/creators/openai",
      "official": false,
      "watch": [
        "v5.0.2",
        "GPT-5.6 Sol"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "v5.0.2",
        "GPT-5.6 Sol"
      ],
      "sha256": "2f92d2e708c5f7e0d789eebdb9c7865c3a463b2c34bfacc0d51d881d588f9c80",
      "foundSignals": [
        "v5.0.2",
        "GPT-5.6 Sol"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "benchmark-aa-meta",
      "sourceType": "benchmark",
      "providerId": null,
      "label": "AA · Meta 厂商榜",
      "url": "https://artificialanalysis.ai/models/creators/meta",
      "official": false,
      "watch": [
        "v5.0.2",
        "Muse Spark 1.3"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "v5.0.2",
        "Muse Spark 1.3"
      ],
      "sha256": "3bfcc34f074b1f531b05924bd996a47dc099f0643d04ca37e1a853afe75e6bf4",
      "foundSignals": [
        "v5.0.2",
        "Muse Spark 1.3"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "benchmark-aa-zai",
      "sourceType": "benchmark",
      "providerId": null,
      "label": "AA · Z.ai 厂商榜",
      "url": "https://artificialanalysis.ai/models/creators/zai",
      "official": false,
      "watch": [
        "v5.0.2",
        "GLM-5.3",
        "GLM-5.3-Flash"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "v5.0.2",
        "GLM-5.3",
        "GLM-5.3-Flash"
      ],
      "sha256": "3a3f52512c5f0a55c9c4ad04e26487270882697a8a5949054f38c91f690a872b",
      "foundSignals": [
        "v5.0.2",
        "GLM-5.3",
        "GLM-5.3-Flash"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "benchmark-aa-deepseek",
      "sourceType": "benchmark",
      "providerId": null,
      "label": "AA · DeepSeek 厂商榜",
      "url": "https://artificialanalysis.ai/models/creators/deepseek",
      "official": false,
      "watch": [
        "v5.0.2",
        "DeepSeek V4 Pro 0813"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "v5.0.2",
        "DeepSeek V4 Pro 0813"
      ],
      "sha256": "764dcc1eb9f842663d5899f9dfa116e7bc068f554d6359e96a7abc93f0e71d79",
      "foundSignals": [
        "v5.0.2",
        "DeepSeek V4 Pro 0813"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    },
    {
      "id": "benchmark-aa-google",
      "sourceType": "benchmark",
      "providerId": null,
      "label": "AA · Google 厂商榜",
      "url": "https://artificialanalysis.ai/models/creators/google",
      "official": false,
      "watch": [
        "v5.0.2",
        "Gemini 3.8 Flash"
      ],
      "lastCheckedAt": "2026-12-17T02:18:20.637Z",
      "ok": true,
      "lastSuccessAt": "2026-12-17T02:18:20.637Z",
      "lastSuccessfulWatch": [
        "v5.0.2",
        "Gemini 3.8 Flash"
      ],
      "sha256": "07c560321fcd0f32bb5e0e1fe7f8e365c27d042c19f6bce810518b9602fdc25c",
      "foundSignals": [
        "v5.0.2",
        "Gemini 3.8 Flash"
      ],
      "changed": true,
      "lastChangedAt": "2026-12-17T02:18:20.637Z",
      "signalChange": null,
      "error": ""
    }
  ],
  "notes": [
    "2026-12-13 读取 AA 智力指数 v5.0.2。主榜数值保留两位小数，厂商分榜按公开的整数记录。旧版分数不参与比较。",
    "Arena 榜单标注 2026-11-22。部分分数由 AI Rank 12 月 7 日转载，具体档位以 Arena 为准。",
    "每百万输出 tokens 的价格不包含输入、缓存或工具费用。订阅和限免无法代表长期按量成本。",
    "工程与终端采用 FrontierCode-AA 2.0 和 Terminal-Bench 4.1。旧版厂商成绩仅作带日期的专项记录。",
    "每日任务仅低频串行检查固定来源。分数和价格由人工核对，保留核对日期。",
    "历史发布节奏只提示关注时间，不承诺发布日期或发布概率。"
  ],
  "curatedAt": "2026-12-13"
};
