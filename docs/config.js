// =========================================================================
// CẤU HÌNH FIREBASE — Được nạp tự động từ GitHub Actions Secrets lúc deploy
// (Không lưu key thật trong mã nguồn công khai)
// =========================================================================
export const firebaseConfig = {
  apiKey: "__FIREBASE_API_KEY__",
  authDomain: "__FIREBASE_AUTH_DOMAIN__",
  databaseURL: "__FIREBASE_DATABASE_URL__",
  projectId: "__FIREBASE_PROJECT_ID__",
  storageBucket: "__FIREBASE_STORAGE_BUCKET__",
  messagingSenderId: "__FIREBASE_MESSAGING_SENDER_ID__",
  appId: "__FIREBASE_APP_ID__"
};

// =========================================================================
// CẤU HÌNH GITHUB REPOSITORY TỰ ĐỘNG KIỂM TRA RELEASES
// =========================================================================
export const githubConfig = {
  owner: "NgocNam2006",
  repo: "Theme_VH"
};
