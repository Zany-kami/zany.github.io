const messages = {
    romantic: [
      "You are the sparkle in my eyes! 💖",
      "I can't help but smile when I think of you.",
      "You're my favorite notification.",
      "Love looks so good on you!",
      "Every moment with you feels magical ✨",
      "You're the reason my heart beats a little faster.",
      "If hugs were stars, I'd give you the sky.",
      "You and I are the perfect rhyme.",
      "You make my heart do the happy dance!",
      "Forever isn't long enough with you."
    ],
    friendly: [
      "You always know how to brighten my day! 🌈",
      "If you were a vegetable, you'd be a cute-cumber!",
      "You're the friend everyone wishes they had.",
      "You're pawsitively awesome! 🐾",
      "Your smile is contagious!",
      "You make everything more fun.",
      "You’re the peanut butter to my jelly!",
      "Life's better with you around.",
      "You bring so much joy to the world!",
      "Just being you is pretty amazing."
    ],
    motivational: [
      "You can do absolutely anything you set your mind to!",
      "Believe in your sparkle ✨",
      "You are stronger than you think.",
      "Every day, you're becoming a better you.",
      "You've got this! 🚀",
      "Dream big, shine bright!",
      "Mistakes are just proof you're trying.",
      "Keep going, you're doing great!",
      "You've got a heart of gold.",
      "Your positivity is powerful."
    ]
  };
  
  let currentCategory = 'romantic';
  
  // Message fade-in/out
  function showMessage(msg) {
    const msgDiv = document.getElementById("message");
    msgDiv.style.opacity = 0;
    setTimeout(() => {
      msgDiv.textContent = msg;
      msgDiv.style.opacity = 1;
    }, 230);
  }
  
  // Animation on click
  function showEffect(x, y) {
    const effectTypes = [
      {class: 'heart', symbol: '💖'},
      {class: 'sparkle', symbol: '✨'},
      {class: 'sparkle', symbol: '💫'},
      {class: 'heart', symbol: '💕'}
    ];
    // Randomly choose heart or sparkle
    const effect = effectTypes[Math.floor(Math.random() * effectTypes.length)];
    const el = document.createElement('span');
    el.className = effect.class;
    el.innerText = effect.symbol;
    el.style.left = (x - 12) + 'px';
    el.style.top = (y - 14) + 'px';
    document.getElementById('effect-container').appendChild(el);
  
    setTimeout(() => {
      el.remove();
    }, 1200);
  }
  
  // Handle generate message button click
  document.getElementById("generateBtn").addEventListener("click", function(e) {
    const msgs = messages[currentCategory];
    const msg = msgs[Math.floor(Math.random() * msgs.length)];
    showMessage(msg);
  
    // Button coordinates (centered)
    const rect = e.target.getBoundingClientRect();
    showEffect(
      rect.left + rect.width/2 + window.scrollX, 
      rect.top + rect.height/2 + window.scrollY
    );
  });
  
  // Handle category toggling
  document.querySelectorAll(".category-toggle button").forEach(btn => {
    btn.addEventListener("click", function() {
      document.querySelectorAll(".category-toggle button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-category");
      // Show a sample message
      showMessage("Click the button for a cute message!");
    });
  });
  