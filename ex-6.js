let height = undefined;
let result;
function nullishCoalescing(height){
    return height ?? "Height is not defined";
}
result=nullishCoalescing(height);
console.log(result); //  Result ควรจะได้ออกมาเป็น “Height is not defined”
