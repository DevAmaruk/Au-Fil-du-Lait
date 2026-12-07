import { Service } from '@angular/core';
import { firestoreDb } from '../core/firebase';
import { collection, getDocs } from 'firebase/firestore';

@Service()
export class BottleService {
  //Method to get the list of bottles from the Firestore database
  public async readBottles() {
    const bottlesCollection = collection(firestoreDb, 'Bottles');
    const bottlesDocs = (await getDocs(bottlesCollection)).docs.map((bottleData) => {
      const bottleDocsData = bottleData.data();
      return bottleDocsData;
    });
    return bottlesDocs;
  }
}
