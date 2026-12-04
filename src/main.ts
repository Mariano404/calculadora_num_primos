import {
    esPrimo,
    raizYResiduo,
    validarNumero,
    factoresPrimos
} from "./app";
import type { CancelToken } from "./app";

const input = document.getElementById("numero") as HTMLInputElement;
const btnAnalizar = document.getElementById("analizar") as HTMLButtonElement;
const btnCancelar = document.getElementById("cancelar") as HTMLButtonElement;
const resultado = document.getElementById("resultado") as HTMLDivElement;
const cargando = document.getElementById("cargando") as HTMLDivElement;

let cancelToken: CancelToken = { cancelado: false };
let activo: CancelToken = { cancelado: false };

btnAnalizar.addEventListener("click", async () => {
    cancelToken.cancelado = false;
    activo.cancelado = true;
    const numeroString: string = input.value;

    if (!validarNumero(numeroString)) {
        resultado.innerHTML = "Ingresa un número entero válido por favor.";
        return;
    }

    const numeroBigInt: bigint = BigInt(numeroString);

    if (numeroBigInt <= 0n) {
        resultado.innerHTML = "El número no puede ser cero ni negativo";
        return;
    }

    const limite = 100000000000n;
    if (numeroBigInt > limite) {
        resultado.innerHTML = `Número demasiado grande, el límite es ${limite.toString()}.`;
        return;
    }
    cargando.innerHTML = `<p>Calculando...</p>`;
    cargando.style.display = "block";
    resultado.innerHTML = "";

    const { raiz, residuo } = raizYResiduo(numeroBigInt, cancelToken);
    const primo = await esPrimo(numeroBigInt, cancelToken);
    const factores = factoresPrimos(numeroBigInt);
    

    if (!cancelToken.cancelado) {
        resultado.innerHTML = `
            <p><strong>Número:</strong> ${numeroBigInt.toString()}</p>
            <p><strong>Es primo:</strong> ${primo ? "Sí" : "No"}</p>
            <p><strong>Raíz entera:</strong> ${raiz.toString()}</p>
            <p><strong>Residuo:</strong> ${residuo.toString()}</p>
            <p><strong>Factores primos que lo dividen:</strong> ${factores.join(", ")}</p>
        `;
        cargando.style.display = "none";
    } else {
        cargando.innerHTML = `<p>Cálculo cancelado.</p>`;
        cargando.style.display = "block";
    }
    activo.cancelado = false;
});

btnCancelar.addEventListener("click", () => {
    if (activo.cancelado == true) {
        cancelToken.cancelado = true;
    }
    resultado.innerHTML = ``;
    input.value = "";
});
