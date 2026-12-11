//Cette interface sert à définir la structure des objets biberon dans l'application.

import { Timestamp } from 'firebase/firestore';

/*Un biberon est représenté par un objet qui contient des propriétés telles que :
    - Quand le biberon a été donné (heure et date) --> Timestamp Firestore
    - Quantité de lait donnée en ml --> number
    - Si des selles ont été observées avant le biberon --> boolean
    - Si la vitamine D a été donnée avant le biberon --> boolean
*/
export interface IBiberon {
  id?: string;
  startedAt: Timestamp;
  amountMl: number;
  hadStoolBefore: boolean;
  hadVitaminDBefore: boolean;
}
