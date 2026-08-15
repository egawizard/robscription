console.log(BigInt("0x7cC75d44E66539b221264cA1f82E835D0C58212D").toString());
let pool = BigInt("0x7cC75d44E66539b221264cA1f82E835D0C58212D");
let zeroForOne = 1n; // true
let encoded = pool | (zeroForOne << 160n);
console.log(encoded.toString());
