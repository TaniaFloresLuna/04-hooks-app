import { ItemCounter } from "./shopping-cart/itemCounter"


//Para crear cada item en una interfaz estas deberían estar en un archivo independiente. Esto es un ejemplo:
interface ItemInCart {
    //colocamos información
    productName: string;
    quantity: number;
}

//creamos arreglo del tipo ItemInCart, es decir la interfaz que creamos antes
const itemInCart: ItemInCart[] = [
    { productName: 'Objeto 1', quantity: 10},
    { productName: 'Objeto 2', quantity: 5},
    { productName: 'Objeto 3', quantity: 15},
    { productName: 'Objeto 4', quantity: 20}
]

export function FirstStepApp() {
    return (
        <>
            {/* <h1>Hello, world!</h1>
            <p>Esto es un parrafo</p>

            <button>Click</button>

            <div>
                <h2>Esto es otro título</h2>
            </div> */}
            <h1>Carrito de compras</h1>

            {/* Aquí se muestran en hard o duro los elementos, sim embargo no es código mantenible */}
            {/* <ItemCounter name = "Objeto 1" quantity = { 10 } />
            <ItemCounter name = "Objeto 2" quantity = { 5 } />
            <ItemCounter name = "Objeto 3" quantity = { 15 } />
            
            <ItemCounter name = "Objeto 4" quantity = { 20 } /> */}

            {/* Para imprimir el arreglo lo hacemos con una expresión con map */}
            {/* al usar parentesis  regresan el objeto*/}
            {/* Al usar item en esta estructura en particular manda error al declarar item sin usar */}
            {/* {itemInCart.map( (item) => (
                <ItemCounter name = { item.productName } quantity = { item.quantity } />
            ))} */}

            {/* Como ejemplo vamos a desustructurar sin embargo no es recomendable en arreglos que contengas mas de 3 elementos*/}
            {itemInCart.map( ({productName, quantity}) => (
                // Cada elemento que se renderiza en un map requiere un key o ID único
                // NO se recomienda usar index del map como key
                <ItemCounter key = {productName} name = { productName } quantity = { quantity } />
            ))}
        </>
    )
}   

