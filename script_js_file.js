const PASSWORD = '4078';
const DRIVE_LINK = 'https://drive.google.com/drive/folders/13zhZA-1uW8o4NBNm2b_0Vp9cM87bkdpO?usp=drive_link';

const display = document.getElementById('display');
const keys = document.querySelectorAll('.key');
const clearBtn = document.getElementById('clear');
const showPlain = document.getElementById('showPlain');
const showHintBtn = document.getElementById('showHint');
const hintImageWrap = document.getElementById('hintImageWrap');
const resultArea = document.getElementById('resultArea');
const viewerWrap = document.getElementById('viewerWrap');
const driveFrame = document.getElementById('driveFrame');

let input = '';
let showNumbers = false;
let hintVisible = false;

function updateDisplay(){
    if(input.length === 0){ display.textContent = '●●●●'; return; }
    display.textContent = showNumbers ? input : '•'.repeat(input.length);
}

showHintBtn.addEventListener('click', ()=>{
    hintVisible = !hintVisible;
    if(hintVisible){
        hintImageWrap.style.display = 'block';
        showHintBtn.textContent = 'Ẩn gợi ý';
    } else {
        hintImageWrap.style.display = 'none';
        showHintBtn.textContent = 'Gợi ý';
    }
});

keys.forEach(k => k.addEventListener('click', ()=>{
    const v = k.textContent.trim();
    if(v === 'OK') return checkPassword();
    if(v === '←'){ input = input.slice(0,-1); }
    else { if(input.length < 12 && /[0-9]/.test(v)) input += v; }
    updateDisplay();
}));

clearBtn.addEventListener('click', ()=>{
    input='';
    updateDisplay();
    resultArea.innerHTML='';
});

showPlain.addEventListener('click', ()=>{
    showNumbers = !showNumbers;
    showPlain.textContent = showNumbers ? 'Ẩn chữ' : 'Hiện chữ';
    updateDisplay();
});

function checkPassword(){
    if(input === PASSWORD){
        resultArea.innerHTML = '<div class="success"> Mật khẩu chính xác — đang mở thư mục...</div>';
        openDrive();
    } else {
        resultArea.innerHTML = '<div class="success" style="background:rgba(255,70,70,0.08);color:#ffc6c6"> Mật khẩu sai. Thử lại.</div>';
        input = '';
        updateDisplay();
    }
}

function openDrive(){
    viewerWrap.style.display = 'none';
    const directLink = DRIVE_LINK;
    resultArea.innerHTML += `<div style="margin-top:8px;font-size:13px;color:#9fb3c8">Mở thư mục Drive trong tab mới: <a href="${directLink}" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Mở thư mục</a></div>`;
    driveFrame.src = directLink;
    viewerWrap.style.display = 'block';
}

document.addEventListener('keydown', (e)=>{
    if(e.key >= '0' && e.key <= '9'){ if(input.length < 12) input += e.key; updateDisplay(); }
    if(e.key === 'Backspace'){ input = input.slice(0,-1); updateDisplay(); }
    if(e.key === 'Enter') checkPassword();
});

updateDisplay();