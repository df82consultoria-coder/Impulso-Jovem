
// Importações via ESM para o browser
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getFirestore, collection, addDoc, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Substitua pelas suas credenciais do Firebase Console
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456:web:abcd"
};

// Inicialização
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const saveUserIdea = async (userId: string, idea: any) => {
  try {
    const docRef = await addDoc(collection(db, "ideas"), {
      ...idea,
      userId,
      createdAt: new Date()
    });
    return docRef.id;
  } catch (e) {
    console.error("Erro ao salvar no Firebase: ", e);
    return null;
  }
};
