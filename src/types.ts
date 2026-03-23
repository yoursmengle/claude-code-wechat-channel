// src/types.ts

export interface ChatChannel {
  readonly name: string;
  start(onMessage: (msg: { userId: string; text: string }) => Promise<string>): Promise<void>;
  send(target: string, text: string): Promise<void>;
}

export type ChannelFactory = (client: any) => Promise<ChatChannel | null>;
