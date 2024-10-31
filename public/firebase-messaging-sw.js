// Scripts for firebase and firebase messaging
importScripts('https://www.gstatic.com/firebasejs/9.7.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.7.0/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker by passing the generated config
const firebaseConfig = {
  apiKey: 'AIzaSyDOVUlqfw5-V5Fb-ZJMpzhEor3G_PE6pBA',
  authDomain: 'chicken-derby-347717.firebaseapp.com',
  projectId: 'chicken-derby-347717',
  storageBucket: 'chicken-derby-347717.appspot.com',
  messagingSenderId: '360651598401',
  appId: '1:360651598401:web:0986cdad415a9e1557b4c0',
};

firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.data.title;
  const notificationOptions = {
    body: payload.data.body,
    icon: 'https://www.chickenderby.com/favicon.ico',
    data: payload.data, // the url which we gonna use later
  };

  self.registration.showNotification(
    notificationTitle,
    notificationOptions,
  );

  self.onnotificationclick = (event) => {
    const { url } = event.notification.data;
    if (url) {
      event.notification.close();
      /**
       * if exists open browser tab with matching url just set focus to it,
       * otherwise open new tab/window with sw root scope url
       */
      const promiseChain = clients
        .matchAll({
          type: 'window',
        })
        .then((windowClients) => {
          let matchingClient = null;

          for (let i = 0; i < windowClients.length; i += 1) {
            const windowClient = windowClients[i];
            if (windowClient.url === url) {
              matchingClient = windowClient;
              break;
            }
          }

          if (matchingClient) {
            return matchingClient.focus();
          }

          return clients.openWindow(url);
        });

      event.waitUntil(promiseChain);
    }
  };
});
