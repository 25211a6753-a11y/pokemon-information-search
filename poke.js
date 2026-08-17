const name=document.getElementById('inp');
const find=document.getElementById('find');
const dis=document.getElementById('dis');
find.addEventListener('click',async()=>{
    const charec=name.value;
    if(name.value===""){
        dis.textContent="Please Enter Character name"
        dis.style.color="red";
        setTimeout(()=>{
            dis.textContent="";
        },300);
        return
    }
    const responce=await fetch(`http://localhost:3003/pokemon?name=${charec}`);
    const data=await responce.json();
    if(!responce.ok){
        dis.textContent="File Not Found";
        dis.style.color="red";
        setTimeout(()=>{
            dis.textContent="";
             dis.style.color="";
        },300);
        return;
    }
     console.log(data);
   dis.innerHTML=`
   <h2>${data.name}</h2>
   <img src="${data.sprites.front_default}" alt="${data.name}">
    <p>🆔 ID: ${data.id}</p>
    <p>⚡ Type: ${data.types[0].type.name}</p>
    <p>📏 Height: ${data.height}</p>
    <p>⚖️ Weight: ${data.weight}</p>
    <p>⭐ Base Experience: ${data.base_experience}</p>
    <p>❤️ HP: ${data.stats[0].base_stat}</p>
    <p>⚔️ Attack: ${data.stats[1].base_stat}</p>
    <p>🛡️ Defense: ${data.stats[2].base_stat}</p>
    <p>✨ Special Attack: ${data.stats[3].base_stat}</p>
    <p>🛡️ Special Defense: ${data.stats[4].base_stat}</p>
    <p>💨 Speed: ${data.stats[5].base_stat}</p>
`;
});
