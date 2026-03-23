# opencode 微信/企业微信接入配置步骤（官方插件方式）

## 1. 安装 opencode 主程序
- 参考 opencode 官方文档安装主程序。

## 2. 配置插件
- 打开 `%APPDATA%\opencode\opencode.json`，在 `plugin` 数组中添加：

```
{
  "plugin": [
    "opencode-chat-channel@latest"
  ]
}
```

## 3. 配置渠道
- 打开 `%APPDATA%\opencode\.env`，添加：

```
CHAT_CHANNELS=wecom
```

## 4. 配置企业微信凭证
- 在 `.env` 文件中添加企业微信的 App ID、App Secret 等（字段名参考插件文档）。

## 5. 启动 opencode
- 启动 opencode，日志应显示企业微信渠道已启动。

---

如需详细字段名或遇到问题，可随时补充。下一步将指导如何将本工程变为自定义 channel 插件。