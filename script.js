const chat = document.getElementById("chat");
const msgInput = document.getElementById("msgInput");
const chooser = document.getElementById("chooser");
const pfp = document.getElementById("pfp");
const filePicker = document.getElementById("filePicker");

/* profile picture change */
pfp.onclick = () => filePicker.click();

filePicker.onchange = e => {
  const file = e.target.files[0];
  if(!file) return;

  const reader = new FileReader();
  reader.onload = ev => {
    pfp.src = ev.target.result;
  };
  reader.readAsDataURL(file);
};

/* open sender chooser */
function openChooser(){
  if(!msgInput.value.trim()) return;
  chooser.classList.remove("hidden");
}

/* send message */
function sendMessage(side){

  const text = msgInput.value.trim();
  if(!text) return;

  const row = document.createElement("div");
  row.className = "msg-row " + side;

  const bubble = document.createElement("div");
  bubble.className = "msg";

  const now = new Date();
  const time =
    now.getHours() + ":" +
    now.getMinutes().toString().padStart(2,"0");

  bubble.innerHTML =
    text +
    "<div class='time'>" +
    time +
    (side==="me" ? " ✓✓" : "") +
    "</div>";

  row.appendChild(bubble);
  chat.appendChild(row);

  msgInput.value="";
  chooser.classList.add("hidden");

  chat.scrollTop = chat.scrollHeight;
}