let formulaire = document.querySelector("form");
let value; 

formulaire.addEventListener("submit", (event)=>{
    event.preventDefault();    
    value = document.getElementById("mot").value;
    let regex = /[0-9]/;
    let regex1=/\W/;      //pour les caracteres speciaux
    let p = document.createElement("p");
    p.setAttribute("id" , "erreur") ;    //Pour creer un Id à p
    p.style.color = "red";
    if(value===""){
        p.innerText = "Veuillez entrer un mot";
       formulaire.after(p);
       setTimeout(()=>{
        p.style.display="none";
    },5000);
}else if (regex.test(value)||regex1.test(value)){
       p.innerText = "Veuillez entrer un mot sans chiffres et sans caractères spéciaux";
       formulaire.after(p);
       setTimeout(()=>{
        p.style.display="none";
       },5000);
    }else {
        formulaire.style.display="none";
        lancerJeu();
    }
 
 
});


function lancerJeu(){
    let hplist  = ["♥","♥","♥","♥","♥"];
    let hp = document.querySelector('.life');
    hp.textContent = hplist; 
    // for (const list of hp) {
        //     hplist.push(list)
        //     console.log(hplist);
        
        // }hello  h+e+l+l+o = hello

        let mystere= document.querySelector(".mystere");
    console.log(mystere);
    
    for( let i=0 ; i< value.length; ++i){
        let span = document.createElement("span");
        span.classList.add("souligne");
        mystere.appendChild(span);
        console.log(span);
        
        // span.style.textDecoration="underline";
        // span.style.padding="1em";
        // span.style.margin="2px";
        // span.style.borderBottom="1px solid black";
    }
    let entry = document.querySelector(".entree");
    let lastKey;
    let compteur = 0;

    let regEnt = /[\n\s]/;
    document.addEventListener("keydown", (e) => {
        lastKey = e.key
        entry.textContent = lastKey 
        
        if(lastKey == regEnt.test(lastKey)){
            alert('you can t click ent')
        }
        
    })
    
    let submit = document.getElementById("btn")

submit.addEventListener("click", () => {
    
    let confirm  = false; 
        for (let i=0; i< value.length; ++i){
            if ( lastKey == value[i]) {
                let result = document.querySelector(`span:nth-of-type(${i + 1})`)
                result.innerText = `${lastKey}`
                confirm = true;
                compteur++
            }
        }

       if(confirm == false){
         hplist.pop()
         hp.innerText = hplist
         let p = document.querySelector('.restant')
         p.innerText += lastKey
          
        }
        if (value.length == compteur) {
            let showDiv = document.querySelector('.show-div')
            let victoryHide = document.querySelector('.victory-hide')
            victoryHide.style.display = 'block'

            showDiv.style.display = 'none'

 
        }
        if (hplist.length == 0) {
            let showDiv = document.querySelector('.show-div')
            let hideDiv = document.querySelector('.hide-div')
            showDiv.style.display = 'none'
            hideDiv.style.display = 'block'
        }
        
    })


}

function reload () {
    document.location.reload()
}

// console.log(hp);
// console.log(hplist);


 

 