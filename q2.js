function calculadora(a, b, operador) {
    if (operador === "+") {
        return a + b;
    } else if (operador === "-") {
        return a - b;
    } else if (operador === "*") {
        return a * b;
    } else if (operador === "/") {
        return b !== 0 ? a / b : "Erro: divisão por zero";
    } else {
        return "Operador inválido";
    }
}


console.log(calculadora(1, 1, "+")); 
console.log(calculadora(1, 1, "-")); 
console.log(calculadora(1, 1, "*")); 
console.log(calculadora(1, 1, "/")); 