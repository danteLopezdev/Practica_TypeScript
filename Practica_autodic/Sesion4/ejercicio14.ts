class ConPrivate {
  private token = "secreto-TS";
}

class ConHash {
  #token = "secreto-JS";
  tieneToken(): boolean { return this.#token.length > 0; }
}

console.log("--- 14 ---");
const a = new ConPrivate();
console.log(a["token"]);          
console.log((a as any).token);    
console.log(JSON.stringify(a));   

const b = new ConHash();
console.log((b as any)["#token"]); 
console.log((b as any).token);     
console.log(JSON.stringify(b));