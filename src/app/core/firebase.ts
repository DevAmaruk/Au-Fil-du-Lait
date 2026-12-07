import { initializeApp } from 'firebase/app';
import { environment } from '../../environments/environment';
import { initializeFirestore, persistentLocalCache } from 'firebase/firestore';

export const app = initializeApp(environment.firebase);
export const firestoreDb = initializeFirestore(app, {
  localCache: persistentLocalCache(),
});
