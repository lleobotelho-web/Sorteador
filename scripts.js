function sortear() {
    const min = Math.ceil(Number(document.getElementById('min').value));
    const max = Math.floor(Number(document.getElementById('max').value));

    if (isNaN(min) || isNaN(max)) {
        alert("Informe valores válidos.");
        return;
    }

    if (min >= max) {
        alert("O número mínimo deve ser menor que o máximo.");
        return;
    }

    const result = Math.floor(Math.random() * (max - min + 1)) + min;

    document.getElementById("resultado").textContent =
        `🎉 Número sorteado: ${result}`;
}
