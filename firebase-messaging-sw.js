// 알림을 받는 서비스 워커. 앱이 닫혀 있어도 알림을 띄운다.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// firebase-config.js와 같은 값 (서비스 워커는 그 파일을 불러올 수 없어서 한 번 더 적음)
firebase.initializeApp({
  apiKey: "AIzaSyAsp0U8EZu5EEoZAKKwPsg7X5tIKUhX9BE",
  authDomain: "dday-board.firebaseapp.com",
  projectId: "dday-board",
  storageBucket: "dday-board.firebasestorage.app",
  messagingSenderId: "356663203565",
  appId: "1:356663203565:web:43004b1aa2ee0c08ebdee4"
});

// 알림 표시는 메시지에 담긴 notification 값으로 자동 처리된다.
firebase.messaging();
