function customBase(number , base){
    base = parseInt(base) ;
    number = parseInt(number) ;
    let ans = "" ;
    let char ;
    while(number > 0) {
        let temp = number%base ;
        if(temp < 10){
            char = String(temp) ;
        }else{
            char = String.fromCharCode(temp+55);
        }
        ans = char + ans ;
        number = Math.floor(number/base) ;
    }
    document.getElementById("ans").textContent = "Ans : " + ans ;
}

function toTen(number, base) {
    let sum = 0; 
    let n = number.length; 
    for (let i = 0; i < n; i++) {
        let digitValue = changeNum(number[i]); 
        sum += digitValue * Math.pow(base, n - i - 1); 
    }
    document.getElementById("ans").textContent = "Ans : " + sum ; 
}

function changeNum(char) {
    if (char >= '0' && char <= '9') {
        return char.charCodeAt(0) - '0'.charCodeAt(0); 
    }
    return char.charCodeAt(0) - 'A'.charCodeAt(0) + 10; 
}
