import { Injectable, inject } from '@angular/core';
import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  user,
} from '@angular/fire/auth';
import { Firestore, doc, setDoc, docData } from '@angular/fire/firestore';
import { Observable, of, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  user$ = user(this.auth);

  userProfile$: Observable<any> = this.user$.pipe(
    switchMap((firebaseUser) => {
      if (!firebaseUser) {
        return of(null);
      }
      return docData(doc(this.firestore, `users/${firebaseUser.uid}`));
    }),
  );

  async register(
    email: string,
    password: string,
    userData: {
      firstName: string;
      lastName: string;
      nationality: string;
      age: number;
      gender: string;
    },
  ) {
    const credential = await createUserWithEmailAndPassword(
      this.auth,
      email,
      password,
    );
    const uid = credential.user.uid;
    await setDoc(doc(this.firestore, `users/${uid}`), {
      uid,
      firstName: userData.firstName,
      lastName: userData.lastName,
      email,
      nationality: userData.nationality,
      age: userData.age,
      gender: userData.gender,
      createdAt: new Date(),
    });
    return credential.user;
  }
  async login(email: string, password: string) {
    const credential = await signInWithEmailAndPassword(
      this.auth,
      email,
      password,
    );
    return credential.user;
  }
  async logout() {
    await signOut(this.auth);
  }
  getUserProfile(uid: string): Observable<any> {
    return docData(doc(this.firestore, `users/${uid}`));
  }
}
