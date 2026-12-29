// ▼ 이 파일만 고치면 돼요 ▼
window.APP_CONFIG = {
  // Firebase 연결 정보 (공개되어도 괜찮은 값이에요. 데이터는 Firestore 규칙이 보호해요)
  firebase: {
    apiKey: "AIzaSyC2GtYSnWeS03FlMsIzDQ6KV5BvaiT1WIo",
    authDomain: "guild-schedule-6f8f0.firebaseapp.com",
    projectId: "guild-schedule-6f8f0",
    storageBucket: "guild-schedule-6f8f0.firebasestorage.app",
    messagingSenderId: "491653526853",
    appId: "1:491653526853:web:d1a756486c26d13df2ba2c"
  },
  // 길드 이름표(영문/숫자). 같은 Firebase로 다른 길드를 따로 쓰고 싶을 때 바꾸세요.
  guildCode: "my-guild"
};

// 쿠폰 시세 중계 주소 (Cloudflare Worker 주소를 따옴표 안에 붙여넣기)
window.COUPON_API = 'https://selene-coupon.selene-coupondarangworkersdev.workers.dev';
