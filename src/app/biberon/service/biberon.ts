import { Service } from '@angular/core';
import { IBiberon } from '../interface/i-biberon';
import { addDoc, collection, getDocs } from 'firebase/firestore';
import { firestoreDb } from '../../core/firebase/firebaseConfig';

//Ce Service est utilié pour gérer les biberons dans l'application.
//Il contient des méthodes pour écrire sur Firestore les données relatives aux biberons
//Il contient également des méthodes pour récupérer les données des biberons depuis Firestore pour les transmettre aux composants qui en ont besoin.

@Service()
export class Biberon {
  private firestoreDb = firestoreDb;

  // Méthode pour ajouter un biberon à Firestore
  public addBiberon(biberon: IBiberon) {
    const biberonColRef = collection(this.firestoreDb, 'biberons');
    const biberbonDocRef = addDoc(biberonColRef, biberon);

    return biberbonDocRef;
  }

  //Méthode pour récupérer tous les biberons depuis Firestore
  public async getBiberons() {
    const biberonColRef = collection(this.firestoreDb, 'biberons');
    const biberonDocs = (await getDocs(biberonColRef)).docs.map((biberonColData) => {
      const biberonDocData = biberonColData.data();

      const biberonStartedAt = biberonDocData['startedAt'];
      const biberonAmountMl = biberonDocData['amountMl'];
      const biberonHadStoolBefore = biberonDocData['hadStoolBefore'];
      const biberonHadVitaminDBefore = biberonDocData['hadVitaminDBefore'];

      const newBiberon: IBiberon = {
        id: biberonColData.id,
        startedAt: biberonStartedAt,
        amountMl: biberonAmountMl,
        hadStoolBefore: biberonHadStoolBefore,
        hadVitaminDBefore: biberonHadVitaminDBefore,
      };

      return newBiberon;
    });
    return biberonDocs;
  }
}
