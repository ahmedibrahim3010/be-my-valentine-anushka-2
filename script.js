function moveButton() {
    var x = Math.random() * (window.innerWidth - 85 - 85) + 85;
    var y = Math.random() * (window.innerHeight - 48 - 48) + 48;
    
    document.getElementById('noBtn').style.left = x + 'px';
    document.getElementById('noBtn').style.top = y + 'px';
}

function nextPage() {
    // When they click yes, clear the page and show the celebration
    document.body.innerHTML = `
        <div style="text-align: center;">
            <h1 style="font-size: 4rem; color: #d81b60;">YAY! 🎉</h1>
            <img src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif" alt="Happy Cat" style="width: 300px;">
        </div>
    `;
}