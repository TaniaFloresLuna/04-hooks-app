//Se conseja que las variables o constantes se declaren antes de la función, así se evita que react
// cicle la busqueda de actualizaciones de variables y gaste recursos de revisión

//importando el tipo CSSProperties de react para usarlo en la declaración de estilos CSS con intelisense
//Como interfaz para el objeto literal de estilos CSS, así se tiene intelisense y se evitan errores de tipeo en las propiedades CSS
import type { CSSProperties } from "react";
import { test } from 'vitest';

const firstName = 'Tania';
    const lastName = 'Luna';

    const favoriteGames = ['Halo', 'Hollow Knight', 'Hogwarts Legacy', 'pinballt'];
    const isActive = false;

    //objetro literal
    const adress = {
        zipCode: '12345',
        city: 'Ciudad de México',
        country: 'México'
    }

    //CSS en formato de objeto literal
    //Aquí podemos usarlo como un objeto literal sin embargo no tenemos intelisense
    // const myStyles = {
    //     backgroundColor: 'gray',
    //     color: 'white'
    // }

    //Para usar CSS con intelisense requerimos importar el tipo CSSProperties de react
        const myStyles: CSSProperties = {
        backgroundColor: 'gray',
        color: 'white',
        inlineSize: '400px',
    }


export function MyAwesomeApp() {

    return (
        <div data-testid="div-app">
            <h1 data-testid="first-name-title"> { firstName } </h1>
            <h3> { lastName } </h3>
            {/* // Muestra array sin espacios, sin comas, sin nada, solo el texto */}
            <p> {favoriteGames} </p>
            {/* // Muestra el array como una lista de elementos */}
            <p> { favoriteGames.join(', ') } </p>

            {/* //No se muestra nada aunque si se crea el elemento */}
            <h1> {isActive} </h1>

            {/* Para mostrar valor pódemos usar .toString o en este caso un ternario */}
            <h1> {isActive ? "Activo" : "No activo"} </h1>

            {/* Para colocar estilos css requerimos usarlo en formato JSX ejempo:  */}
            {/* style = {{ backgroundColor: 'blue', color: 'white' }} */}
            {/* El primer par de llaves es para decirle a JSX que lo que sigue es un objeto de JavaScript */}
            {/* El segundo par de llaves es para decirle a JSX que lo que sigue es un objeto de JavaScript con estilos CSS */}
            {/* También podemos usar condicionales en style css */}

            {/* React no tolera impresiones de objetos de esta manera */}
            {/* Para acceder a los objetos se requiere convertir en stringify sí se requiere imprimir el objeto literal */}
            {/* <p> {adress} </p> */}
            {/* <p style={{ backgroundColor: 'gray', color: 'white' }}> {JSON.stringify(adress)} </p> */}
            <p style={myStyles}> {JSON.stringify(adress)} </p>
            

        </div>
    )
}

//Función de flecha
// export const MyAwesomeApp = () => {
//     return (
//         <>
//             <h1>Tania</h1>
//             <h3>Luna</h3>
//         </>
//     )
// }