const firebaseConfig = {
  apiKey: "AIzaSyAtaQ0n8whwASU0vYAHuVI7aHT4vODleQU",
  authDomain: "vanhoctrungdai.firebaseapp.com",
  projectId: "vanhoctrungdai",
  storageBucket: "vanhoctrungdai.firebasestorage.app",
  messagingSenderId: "159314955859",
  appId: "1:159314955859:web:22c915bbf4af2f1faac0a6"
};
// Lưu ý: apiKey của Firebase web là thông tin công khai, không phải bí mật.
// Bảo mật dữ liệu nằm ở Firestore Security Rules (firestore.rules).

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

/* ===== XÁC THỰC GIÁO VIÊN (Firebase Authentication) ===== */
function applyTeacherState(user) {
  window.isTeacher = !!user;
  window.teacherUid = user ? user.uid : null;
  document.documentElement.classList.toggle('teacher-mode', !!user);
  const label = document.getElementById('auth-label');
  if (label) label.textContent = user ? 'Thoát' : 'Giáo viên';
  if (!user && window.Editor && Editor.pageEdit) Editor.togglePage(false);
  if (window.app && app.onTeacherChange) app.onTeacherChange();
}

auth.onAuthStateChanged((user) => {
  applyTeacherState(user);
});

window.TeacherAuth = {
  openLogin: function () {
    const modal = document.getElementById('login-modal');
    if (!modal) return;
    document.getElementById('login-error').style.display = 'none';
    document.getElementById('login-password').value = '';
    modal.style.display = 'flex';
    setTimeout(() => document.getElementById('login-email').focus(), 50);
  },

  closeLogin: function () {
    const modal = document.getElementById('login-modal');
    if (modal) modal.style.display = 'none';
  },

  submitLogin: async function () {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const errBox = document.getElementById('login-error');
    const btn = document.getElementById('login-submit');
    errBox.style.display = 'none';
    btn.disabled = true;
    btn.textContent = 'Đang đăng nhập...';
    try {
      await auth.signInWithEmailAndPassword(email, password);
      document.getElementById('login-password').value = '';
      this.closeLogin();
    } catch (e) {
      const messages = {
        'auth/invalid-credential': 'Sai email hoặc mật khẩu.',
        'auth/invalid-login-credentials': 'Sai email hoặc mật khẩu.',
        'auth/wrong-password': 'Sai email hoặc mật khẩu.',
        'auth/user-not-found': 'Sai email hoặc mật khẩu.',
        'auth/invalid-email': 'Email không hợp lệ.',
        'auth/too-many-requests': 'Đăng nhập sai quá nhiều lần. Vui lòng thử lại sau ít phút.',
        'auth/network-request-failed': 'Không có kết nối mạng.',
        'auth/user-disabled': 'Tài khoản này đã bị khóa.'
      };
      errBox.textContent = messages[e.code] || ('Không đăng nhập được (' + (e.code || e.message) + ').');
      errBox.style.display = 'block';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Đăng Nhập';
    }
  },

  logout: async function () {
    await auth.signOut();
    alert("Đã thoát chế độ Giáo viên. Hiện đang ở góc nhìn Học sinh.");
  }
};

// Dọn cờ đăng nhập kiểu cũ (không còn dùng)
try { localStorage.removeItem('IS_TEACHER'); } catch (e) {}

/* ===== ĐỒNG BỘ DỮ LIỆU =====
 * Việc đọc / ghi dữ liệu nằm ở js/store.js (mỗi mục là một tài liệu Firestore).
 */
