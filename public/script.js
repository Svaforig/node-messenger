const socket = io();
const feed = document.getElementById('chat-feed');
const input = document.getElementById('msg-input');

function send() {
    const text = input.value.trim();
    if (!text) return;
    socket.emit('message-to-server', { text });
    draw({ text }, 'out');
    input.value = "";
}

socket.on('message-to-clients', (data) => draw(data, 'in'));

function draw(data, side) {
    const div = document.createElement('div');
    div.className = `bubble ${side}`;
    div.innerText = data.text;
    feed.appendChild(div);
    feed.scrollTop = feed.scrollHeight;
}

async function startCall() {
    try {
        const s = await navigator.mediaDevices.getUserMedia({video: true, audio: true});
        document.getElementById('video-ui').style.display = 'block';
        document.getElementById('v-stream').srcObject = s;
    } catch(e) { alert("Включи камеру в браузере!"); }
}

function stopCall() {
    const v = document.getElementById('v-stream');
    if (v.srcObject) v.srcObject.getTracks().forEach(t => t.stop());
    document.getElementById('video-ui').style.display = 'none';
}

input.onkeypress = (e) => { if(e.key === 'Enter') send(); };
