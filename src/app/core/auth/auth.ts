import { Service } from '@angular/core';
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { app, firestoreDb } from '../firebase';

@Service()
export class Auth {
  private auth = getAuth(app);
  private firestoreDb = firestoreDb;

  public async signUpUser(email: string, password: string) {
    const userCred = await createUserWithEmailAndPassword(this.auth, email, password);
    return userCred;
  }

  public async signInUser(email: string, password: string) {
    const userCred = await signInWithEmailAndPassword(this.auth, email, password);
    return userCred;
  }

  public async signOutUser() {
    await signOut(this.auth);
  }
}
