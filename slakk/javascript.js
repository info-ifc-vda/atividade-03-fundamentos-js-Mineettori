function atv(c) {
    switch (c) {
        case 1: 
            function desconto(valor, desconto) {
                let valorDesconto = valor - (valor * desconto) / 100;
                console.log(`O valor final é: ${valorDesconto}`);
            }
            desconto(300, 16);
        break
        case 2:
            function triangulo(a, b) {
                const hipotenusa = Math.sqrt((a * a) + (b * b));
                console.log(`A hipotenusa é: ${hipotenusa}`);
            }
            triangulo(4, 3);
        break
        case 3:
            function boasVindas(nome, horas) {
                if (horas < 12) {
                    console.log(`Bom dia, ${nome}!`);
                } else if (horas < 18) {
                    console.log(`Boa tarde, ${nome}!`);
                } else {
                    console.log(`Boa noite, ${nome}!`);
                }
            }
            boasVindas("Mineettori", 10);
            boasVindas("Mineettori", 13);
            boasVindas("Mineettori", 19);
        break
    }
}
atv(1);