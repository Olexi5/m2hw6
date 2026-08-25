export function power(a, b){
    let x = a;
    for(let i=1; i<b; i++){
        x*=a
    }
    return x
}