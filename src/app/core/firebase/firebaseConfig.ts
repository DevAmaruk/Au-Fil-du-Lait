import { environment } from '../../../environments/environment';
import { initializeFirestore, persistentLocalCache } from 'firebase/firestore';
import { initializeApp } from 'firebase/app';

export const app = initializeApp(environment.firebase);
export const firestoreDb = initializeFirestore(app, {
  localCache: persistentLocalCache(),
});
