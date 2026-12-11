// Firebase Cloud Messaging - Service Worker

// Cargar Firebase
importScripts(
  'https://www.gstatic.com/firebasejs/10.20.0/firebase-app-compat.js'
);
importScripts(
  'https://www.gstatic.com/firebasejs/10.20.0/firebase-messaging-compat.js'
);

// Configuración de Firebase
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNd2Pb8M9oBh_F0TSQOoZHesOz2oFGkrw",
  authDomain: "drivercm-a2c45.firebaseapp.com",
  projectId: "drivercm-a2c45",
  storageBucket: "drivercm-a2c45.firebasestorage.app",
  messagingSenderId: "1099219425231",
  appId: "1:1099219425231:web:dfbea03d1b7934708fa4ba",
  measurementId: "G-48RL6B0GEV"
};
firebase.initializeApp(firebaseConfig);

// Inicializar mensajería
const messaging = firebase.messaging();

// Recibir notificaciones en segundo plano
messaging.onBackgroundMessage((payload) => {
  console.log('Notificación recibida:', payload);

  const notificationTitle =
    payload.notification?.title || 'DriverCM';

  const notificationOptions = {
    body: payload.notification?.body || 'Tienes una nueva notificación',
    icon: '/favicon.ico',
    data: payload.data || {}
  };

  self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});
