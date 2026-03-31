//rafc tab para autocompletar función de flecha

import { useState } from "react"

interface Props {
    name: string,
    quantity?: number,
}

//import de css al final para estandarizar
import './itemCounter.css'


//El argumento describe las props que se reciben
//La asignación de valor en el argumento NO es recomendable hacerla en esta pieza del código
export const ItemCounter = ( {name, quantity = 1 }: Props ) => {

    //LOS HOOKS SIEMPRE DEBEN ESTAR EN ESTA SECCIÓN DEL CÓDIGO
    //Este ejemplo es obsoleto o casi nulo de usar. 
    //podemos ver que lo lee como un arreglo de numero y un objeto dispatch que no bede usarse como setCount (100) ya que cicla l función
    //const itmcount = useState (10)

    // const   [ count, setCount ] = useState(10)
    //Sí solo se quede como {name, quantity}: Props detecta que puede ser undefined, lo que vulnera el código por lo que se igualará a 1
    const   [ count, setCount ] = useState(quantity)

    //Tarea
    //función para agregar
    //Hace un rerander para actualizar el contador
    const handleAdd = () => {
        setCount (count +1);
    };
    //función para quitar
    const handleSubtract = () => {
        //evita que de números negativos
        if ( count ===1 ) return;
        setCount (count -1);
    }; 

    //Para usar funciones logicas para eventos en elementos debe ser dentro de esta función a diferencia de las variables
    //ejemplo:
    // const handleClick = () => {
    //     console.log( `Click en ${ name }` )
    // }

    return (
        <section className="item-row">

            <span className="text-width" style={{
                color: count === 1 ? 'red' : 'black',
            }}> {name} </span>

            {/* Evento en cada click con template literal -- backtick con AltGr + } o alt + 96*/}
            {/* NO es recomendable trabajar funciones logicas dentro de los elementos */}
            {/* <button
            onClick={ (event) => {
                // Al poner event entre parentesis pedimos el parametro del evento en si, en este ejemplo imprimimos todo el objeto del evento onClick
                console.log( event )
                console.log( `Click ${name}` ); 
            }} 
            > +1 </button> */}

            {/* Esta referencia es para evento sencillo, sí requerimos algun parametro/argumento, se debe typear en la función logica */}
            <button onClick={ handleAdd }> +1 </button>
            <span> {count} </span>
            <button onClick={ handleSubtract }> -1 </button>
        </section>
    )
}

