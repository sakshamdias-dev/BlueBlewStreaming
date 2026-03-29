
        function logout(){
            window.location="/Sign In Sign Out/login.html";
            localStorage.setItem('username','null');
            localStorage.setItem('isLoggedIn','false');

        }