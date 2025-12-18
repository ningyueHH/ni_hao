document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === '张鱼小丸子' && password === '@123zhangyuting') {
        window.location.href = 'profile.html';
    } else {
        alert('用户名或密码错误！');
    }
});