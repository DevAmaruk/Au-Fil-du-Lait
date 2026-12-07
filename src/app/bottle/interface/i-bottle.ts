import { Timestamp } from 'firebase/firestore';

export interface IBottle {
  id: string;
  amountMl: number;
  startedAt: Timestamp;
  hadStool: boolean;
}
