
        if(localStorage.getItem('isLoggedIn')==='true'){
            const uname_entered= localStorage.getItem('username');
            console.log(uname_entered); 
            const a = document.getElementById('accnt'); 
            a.innerHTML = `<img id="acc_img" src="3135715.png" height="2%" width="2%" align="CENTER" alt="Account Icon"> ${uname_entered}/logout`; 
        }
