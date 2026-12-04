export interface CancelToken {
    cancelado: boolean;
}


export async function esPrimo(num: bigint, token?: CancelToken): Promise<boolean> {
    if (num <= 1n) return Promise.resolve(false);

    let i = 2n;
    return new Promise((resolve) => {
        const iterar = () => {
            if (token?.cancelado) return resolve(false);
            if (i * i > num) return resolve(true);
            if (num % i === 0n) return resolve(false);
            
            i++;
            if (i % 1000n === 0n) {
                setTimeout(iterar, 0);
            } else {
                iterar();
            }
        };
        iterar();
    });
}

export async function divisores(num: bigint, raiz: bigint, token?: CancelToken): Promise<bigint[]> {
    const numDivisores: bigint[] = [];
        let i = 2n;

    return new Promise((resolve) => {
        const iterar = async () => { 
            if (token?.cancelado) return resolve(numDivisores);
            if (i > raiz) return resolve(numDivisores);

            if (num % i === 0n) {
                if (await esPrimo(i, token)) {
                    numDivisores.push(i);    
                }
                if (token?.cancelado) return resolve(numDivisores);
            }                                            
            i++;
            if (i % 1000n === 0n) setTimeout(iterar, 0);
            else iterar();
        };
        iterar();
    });
}



export function raizYResiduo(num: bigint, token?: CancelToken): { raiz: bigint; residuo: bigint } {
    let raiz = 0n;

    while ((raiz + 1n) * (raiz + 1n) <= num) {
        if (token?.cancelado) break;
        raiz++;
    }

    const residuo = num - (raiz * raiz);

    return { raiz, residuo };
}

export function validarNumero(inputString: string): boolean {
    if (inputString.trim() === "") return false;
    try {
        BigInt(inputString);
        return true;
    } catch (e) {
        return false;
    }
}

export function factoresPrimos(num: bigint): bigint[] {
    const factores: bigint[] = [];
    let divisor = 2n;

    while (divisor * divisor <= num) {
        if (num % divisor === 0n) {
            factores.push(divisor);

            while (num % divisor === 0n) {
                num /= divisor;
            }
        }

        divisor++;
    }

    if (num > 1n) {
        factores.push(num);
    }

    return factores;
}
