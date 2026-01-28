export interface Message {
  id: number;
  name: string;
  img: string;
  time?: string;
  msg?: string;
  subUser?: string;
  badge?: string;
  muted?: boolean;
  wave?: boolean;
  group?: boolean;
  mention?: boolean;
  sent?: boolean;
  icon?: string;
  isCall?: boolean;
}

export interface Call {
  id: number;
  name: string;
  type: 'missed' | 'outgoing' | 'incoming' | 'video';
  label: string;
  time: string;
  img: string;
  destructive?: boolean;
  count?: number;
}

export interface Token {
  id: string;
  symbol: string;
  name: string;
  price: string;
  change: string;
  changeType: 'positive' | 'negative';
  balance: string;
  balanceUsd: string;
  color: string;
  icon?: string;
  iconImg?: string;
  iconText?: string;
}

export interface Short {
  id: number;
  user: string;
  userImg: string;
  videoImg: string;
  likes: string;
  comments: string;
  caption: string;
  music: string;
}
