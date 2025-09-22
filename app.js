window.addEventListener('DOMContentLoaded', initApp);

const BaseURL = "https://jsonplaceholder.typicode.com/users";

async function initApp() {
    const users = await getUsersAsync();
     displayUsers(users);
    
}

async function getUsersAsync(){
    const response = await fetch(BaseURL)
     if(!response.ok){
        console.error(error)
     }
     return await response.json();

}

function displayUsers(users){
    users.forEach(u => displayUser(u))
}

function displayUser(user){
    const ul = document.querySelector("#userName");
    const ul2 = document.querySelector("#userEmail");
    const li = document.createElement("li");
    const li2 = document.createElement("li");
    li.textContent = `${user.name}`;
    li2.textContent= `${user.email}`;
    ul.appendChild(li)
    ul2.appendChild(li2)
    
}