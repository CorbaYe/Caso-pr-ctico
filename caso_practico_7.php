<?php

function obtenerNPrimos($n){
    $primos = [];
    $numero = 2;

    while (count($primos) < $n){
        $esPrimo = true;
        for ($i = 2; $i < $numero; $i++){
            if($numero % $i == 0){
                $esPrimo = false;
                break;
            }
        }

        if($esPrimo){
            $primos[] = $numero;
        }
        $numero++;
    }

    return $primos;
}

$entrada = readline("Ingrese la cantidad de números primos que desea ver: ");

$cantidad = (int)$entrada;

echo "Calculando los primeros $cantidad números primos\n";

$resultado = obtenerNPrimos($cantidad);

print_r($resultado)
?>