---
name: delivery-verification
description: 在 Claude 结束轮次前，检查代码/配置/文档改动是否已完成验证（测试、lint、类型检查、功能验证、TODO检查）。若未验证则阻止结束，要求继续工作。
metadata:
  type: project
  created: 2026-06-16
---

## 规则

当 Claude 本轮修改了代码、配置或文档，但**没有**以下任一验证动作时，**不允许结束**该轮次：

- 运行了测试命令（npm test、pytest、jest、cargo test 等）
- 运行了 lint / typecheck（eslint、tsc、biome 等）
- 运行了构建命令（npm run build 等）
- 做了功能验证（启动应用、curl 接口、截图确认等）
- 检查了 TODO / checklist

如果已经验证过，正常放行。

## 触发条件

Hook 在每轮对话结束时自动运行，无需手动操作。

## 工作原理

1. Hook 读取最近几轮的对话上下文
2. 判断是否有文件修改（Edit/Write/NotebookEdit）
3. 判断后续消息中是否有验证证据
4. 有修改 + 无验证 → 返回 BLOCK，Claude 必须继续验证
5. 无修改 / 已验证 → 返回 ALLOW，正常结束
