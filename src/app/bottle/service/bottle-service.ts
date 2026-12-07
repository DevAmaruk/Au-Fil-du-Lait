import { Service } from '@angular/core';
import { firestoreDb } from '../../core/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { IBottle } from '../interface/i-bottle';

@Service()
export class BottleService {
  //Method to get the list of bottles from the Firestore database
  public async readBottles() {
    const bottlesCollection = collection(firestoreDb, 'Bottles');
    const bottlesDocs = (await getDocs(bottlesCollection)).docs.map((bottleData) => {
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
