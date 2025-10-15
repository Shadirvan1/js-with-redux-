const {createStore}=Redux;

function Reducer(state = {count :0 },action){
     switch(action.type){
      case "inc":
        return {count:state.count + 1};
        case "dec":
        return {count:state.count - 1};
        default:
return state
     }

}



const store =createStore(Reducer)

store.subscribe(()=>{
document.getElementById("h1").innerText = store.getState().count;


})
document.getElementById("inc").onclick=()=>store.dispatch({type:"inc"})
document.getElementById("dec").onclick=()=>store.dispatch({type:"dec"})