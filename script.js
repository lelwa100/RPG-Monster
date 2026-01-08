
   /** 
 * RPG ENGINE - HIGH ORDER FUNCTIONS MINI GAME
 */
 //----1. The forge (HOF: Reruns a functions) --
 
 const createStance= (multiplier)=>{
    return (basePower)=>basePower * multiplier;
    }

    const berskerStance = createStance(3);// deals 30  damage points
    const holyStance = createStance(-2) // deal -20 damage
    const stealthStance = createStance(0.5) // deals  5 damage 


    //----2 Hero state (HOF: closure/state management)---
    //This "remembers" the level variable inside its own private scope

    const createHero = (name)=> {
        let level = 1;
        return ()=> {
            level++;
            return level
        }
    }

    const levelUp = createHero("Knight");

    // ---3 The Data ---

    let monsters = [
        {name:"Slime", hp: 20},
        {name:"Goblin", hp: 50},
        {name:"Tembisa Mermaid", hp: 150},
    ]

    // --4. The UI updater ---
    //simple function to sync our JS data with the HTML tags

    const updateUI=(totalHP, message)=>{
        document.getElementById("monster-hp").innerText= `Total Enemy HP: ${totalHP}`;
        document.getElementById('game-message').innerText= message;
    }


    //Modify UI to perform turn to use our UI page
    const performTurn=(stanceCallback, messageText)=>{
        const basePower = 10;
        //.1st HOF map:transform the data
        monsters= monsters.map(m=>{
            const change =stanceCallback(basePower);
            return {...m, hp: Math.max(0,m.hp - change)}
        })

        // 2nd HOF reduce
        const currentTotalHP= monsters.reduce((sum, m)=> sum + m.hp, 0);
       
        //3. ui callback: update the screen
        if (currentTotalHP<=0){
            updateUI(0, "🏆 Victory! you sent the mermaid back to Limpopo")
        }
        console.table(monsters)
    }
        //Finally lets wire the keyboard

        window.addEventListener('keydown',(event)=>{
            const key = event.key.toLowerCase();
            if (key=== 'a'){
                performTurn(berskerStance, "⚒️ You swung your blade");

            }
            else if (key=== 'h'){
                performTurn(holyStance, "✨ Healing powers of Gogo maweni taking effect")
            }
            else if (key ==='l'){
                const newLevel = levelUp();
                updateUI(monsters.reduce((s,m) => s + m.hp,0),`🌟Level up ! You are now level ${newLevel}`);
            }
        })
