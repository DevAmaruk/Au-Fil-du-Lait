import { Service } from '@angular/core';
import { firestoreDb } from '../../core/firebase';
import { collection, getDocs, query, Timestamp, where } from 'firebase/firestore';
import { IBottle } from '../interface/i-bottle';

@Service()
export class BottleService {
  //Method to get the list of bottles from the Firestore database
  public async readBottles(selectedDate: Date) {
    const bottlesCollection = collection(firestoreDb, 'Bottles');

    const afterMidnightTime = new Date(selectedDate);
    afterMidnightTime.setHours(0, 0, 0, 0);
    const afterMidnightTimestamp = Timestamp.fromDate(afterMidnightTime);

    const beforeMidnightTime = new Date(afterMidnightTime.getTime());
    beforeMidnightTime.setDate(beforeMidnightTime.getDate() + 1);
    const beforeMidnightTimestamp = Timestamp.fromDate(beforeMidnightTime);

    const startedAt = query(
      bottlesCollection,
      where('startedAt', '>=', afterMidnightTimestamp),
      where('startedAt', '<', beforeMidnightTimestamp),
    );

    const bottlesDocs = (await getDocs(startedAt)).docs.map((bottleData) => {
      const bottleDocsData = bottleData.data();

      const newBottle: IBottle = {
        id: bottleData.id,
        amountMl: bottleDocsData['amountMl'],
        startedAt: bottleDocsData['startedAt'],
        hadStool: bottleDocsData['hadStool'],
      };

      return newBottle;
    });
    return bottlesDocs;
  }
}
