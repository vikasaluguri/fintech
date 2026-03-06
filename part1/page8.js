let i=1
let j=1
let k=1
while(i<=5){
    console.log(i)
    i++
}
while (j<=5){
    console.log(i)
    if(i==3){
        break
    }
    i++
}
while(k<=5){
    i++
    if (i==3){
        continue
    }
    console.log(i)
}