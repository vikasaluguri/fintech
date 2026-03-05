export default function add(a, b) {    
    return a + b;
}
//as we used default there is no need to use{} when importing, we can use any name to import the function.
export function subtract(a, b) {
    return a - b;
}

//or

function add(a, b) {    
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
export { add, subtract };//export default add;