// 파이어베이스 웹 앱 설정 (공개돼도 괜찮은 값 — 데이터는 firestore.rules가 주인 계정만 허용)
export const firebaseConfig = {
  apiKey: "AIzaSyAsp0U8EZu5EEoZAKKwPsg7X5tIKUhX9BE",
  authDomain: "dday-board.firebaseapp.com",
  projectId: "dday-board",
  storageBucket: "dday-board.firebasestorage.app",
  messagingSenderId: "356663203565",
  appId: "1:356663203565:web:43004b1aa2ee0c08ebdee4"
};

// 보드를 쓸 수 있는 유일한 구글 계정
export const OWNER_EMAIL = "shinhs2549@gmail.com";

// 파이어베이스 → 프로젝트 설정 → 클라우드 메시징 → 웹 푸시 인증서의 "키 쌍" 값
export const VAPID_KEY = "BFaTaAi0VWoTguUZOp9ow4cz7nbtCmbfgog5mv0tz1AGit1pJl7f0kazWxBj43snAf8V3bNw4LjUJbrONJousJ0";
