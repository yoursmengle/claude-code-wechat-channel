import type { ChatChannel, ChannelFactory } from "../../types";

// 你需要引入/实现与个人微信通信的SDK或API
// 这里只给出结构骨架，具体收发消息逻辑需结合实际微信协议或第三方库实现

class WechatPersonalChannel implements ChatChannel {
  readonly name = "wechat";

  async start(onMessage: (msg: { userId: string; text: string }) => Promise<string>) {
    // TODO: 初始化与个人微信的连接，监听消息
    // 每当收到消息时，调用 onMessage({ userId, text })
    // 并将 onMessage 的返回值作为回复发送给用户
  }

  async send(target: string, text: string) {
    // TODO: 通过个人微信发送消息到 target 用户
  }
}

export const wechatChannelFactory: ChannelFactory = async (client) => {
  // TODO: 读取配置，判断是否启用本渠道
  // 返回 new WechatPersonalChannel() 或 null
  return new WechatPersonalChannel();
};
