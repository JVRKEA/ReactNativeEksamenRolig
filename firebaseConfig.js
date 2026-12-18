import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAziEtZUo_KWBJwD7rUKbnYsWI4tPrlEFU',
  authDomain: 'situationsquizeksamen.firebaseapp.com',
  projectId: 'situationsquizeksamen',
  storageBucket: 'situationsquizeksamen.firebasestorage.app',
  messagingSenderId: '433568630858',
  appId: '1:433568630858:web:ee34b85a6e9fd64ae73eb3',
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
