// src/index.ts
import { wechatChannelFactory } from "./channels/wechat/index";
import type { ChannelFactory } from "./types";

// 注册所有自定义 channel
export const CHANNEL_FACTORIES: ChannelFactory[] = [
  wechatChannelFactory,
];
