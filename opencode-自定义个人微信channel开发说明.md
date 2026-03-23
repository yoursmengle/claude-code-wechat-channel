# opencode 自定义个人微信 channel 插件开发说明

1. 目录结构建议：

```
src/
  channels/
    wechat/
      index.ts   # 个人微信 channel 适配器
  types.ts       # ChatChannel 接口定义
  index.ts       # 注册所有自定义 channel
```

2. ChatChannel 接口定义（见 src/types.ts）：
- name: string
- start(onMessage): 启动监听，收到消息时调用 onMessage
- send(target, text): 主动发送消息

3. 个人微信适配器（src/channels/wechat/index.ts）：
- 需集成个人微信的消息收发能力（可用第三方库如 wechaty、itchat-uos 等，或自研协议）
- 收到消息时调用 onMessage({ userId, text })，并将其返回值作为回复发回

4. 注册工厂（src/index.ts）：
- 导出 CHANNEL_FACTORIES 数组，供主程序加载

5. 参考：
- 你可参考 wechat-channel.ts 的 ilink 协议实现，或直接用 wechaty 等库实现个人微信的消息监听与发送。

---

如需具体 wechaty 集成代码或有其他需求，请告知。