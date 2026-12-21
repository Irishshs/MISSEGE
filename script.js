history.scrollRestoration = "manual";
window.scrollTo(0, 0);
const loginForm = document.getElementById('login-form');
const loginOverlay = document.getElementById('login-overlay');
const usernameInput = document.getElementById('username'); // Grab the input field
const ans = ["katkat", "kat", "katya", "mae", "yambot", "oca", "ganda", "sungit", "katrina"];
const falling = ["🥀", "🪻", "🌹", "🪷", "🌷", "🌼", "🌺", "🌸", "🌻", "💮",];
const falls = document.getElementById("fall_flower");
const display = document.getElementById('d_passk');
const keys = document.querySelectorAll('.keys');
let digits = "";
const CODE = "5201314";
const nameScreen = document.getElementById('name-screen');
const passkey = document.getElementById('passkey');
const censor = document.querySelectorAll('.censor');

censor.forEach(function(censors){
  censors.addEventListener('click', function(){
    censors.classList.toggle('appeared');
  });
});


function unlock(){
  document.body.classList.add('unlocked');
  loginOverlay.classList.add('fade-content');

  setTimeout(() => {
    loginOverlay.classList.add('rolled-up');
  }, 400);

  rain();

  loginOverlay.addEventListener('transitionend', function(e){
    if (e.propertyName === 'transform'){
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    }
  });
}

keys.forEach(function(key){
  key.addEventListener('click', function(){
    const value = key.dataset.key;
    
    if (value === "x"){
      digits = digits.slice(0, -1);
    } else if (value === "enter"){
      if (digits === CODE){
        digits = "";
        unlock();
      } else {
        alert("Sorry wrong passkey");
        digits = "";
      }
    } else if (digits.length < CODE.length){
      digits += value;
    }
    display.textContent = digits;
  });
});

function makeFlower(){
  if (falls.children.length < 15) {
  
  const flower = document.createElement("div");
  const set_ind = Math.floor(Math.random() * falling.length);
  const xPos = Math.random() * window.innerWidth;
  const size = Math.random() * 30 + 40;
  flower.style.left = (`${xPos}px`);
  flower.style.fontSize = (`${size}px`);
  flower.textContent = (falling[set_ind]);
  flower.classList.add("flower");
  falls.appendChild(flower);

  flower.addEventListener('animationend', function(){
    flower.remove(); 
  });
  }
}

function rain(){
  makeFlower();
  setTimeout(rain, Math.random() * 1000 + 500);
}

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const typed = usernameInput.value.trim();
  const lower = typed.toLowerCase();
  const right = lower.split(" ");

  const check = right.some(function(w){
    return ans.includes(w);
  });

  if (check){
    alert(`Haii ${typed}`);
    nameScreen.classList.add('no_show');
    passkey.classList.remove('no_show');
  } else {
    alert("Wrong name sorry!");
  }
});

