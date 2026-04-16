document.addEventListener('DOMContentLoaded', () => {
  
  // SINGLE Login Logic - Combined for Admin and Guests
  const loginBtn = document.getElementById('btn-login');
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      const email = document.getElementById('email').value.toLowerCase();
      const password = document.getElementById('password').value;
      const errorMsg = document.getElementById('errorMsg');

      if (!email || !password) {
        if (errorMsg) {
          errorMsg.textContent = "Please enter both email and password.";
          errorMsg.classList.add('visible');
        }
      } else {
        // Combined Check: Admin vs Guest
        if (email === 'admin@hotel.com') {
          window.location.href = 'admin.html';
        } else {
          window.location.href = 'rooms.html';
        }
      }
    });
  }

  // Registration Logic
  const registerBtn = document.getElementById('btn-register');
  if (registerBtn) {
    registerBtn.addEventListener('click', () => {
      alert("Account created successfully!");
      window.location.href = 'rooms.html';
    });
  }

  // Booking Logic (Event Delegation)
  document.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('btn-book')) {
      window.location.href = 'bookings.html';
    }
  });

  // Logout Logic
  const logoutLinks = document.querySelectorAll('nav a');
  logoutLinks.forEach(link => {
    if (link.textContent.trim().toLowerCase() === 'logout') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'index.html';
      });
    }
  });
});