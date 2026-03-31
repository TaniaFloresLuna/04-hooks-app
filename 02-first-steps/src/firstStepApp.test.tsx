import { afterEach, describe, expect, test, vi } from "vitest";
import { FirstStepApp } from "./fisrstStepApp";
import { render, screen } from "@testing-library/react";

//Refactirización
//al usar fn() es una función simulada usada para text
//Extrajimois el mock de abajo
const mockItemCounter = vi.fn((_props:unknown) => {
    return <div data-testid="ItemCounter" />
});

vi.mock('./shopping-cart/itemCounter', () => ({
    ItemCounter: (props: unknown) => mockItemCounter(props),
}));


//Mock es un componente "ficticio"
//Dentro de la función de flecha hacemos el retorno implicito cuando ponemos ({})
//
// vi.mock('./shopping-cart/itemCounter', () => ({
//     //Podemos usar obtener todas las propiedades de los elementos y desestructurarlos
//     ItemCounter: (props:unknown) => <div 
//     data-testid="ItemCounter" 
//     name={props.name} 
//     quantity={props.quantity}
//     />
// }));


describe('FirstStepApp', () =>{


    //Para evitar errores al usar toHaveBeenCalledTimes, debemos usar el método beforeEach o afterEach para limpiar el mock
    //Ayuda a limpar el render despues de cada test
    afterEach(() => {
        vi.clearAllMocks();
    });

    test('Should match snapshot', () => {
        const { container } = render(<FirstStepApp/>);
        expect(container).toMatchSnapshot();
        
        screen.debug();
    });

    test('Should render correct number of ItemCounter components', () =>{

        render(<FirstStepApp/>);
        const itemCounterDiv = screen.getAllByTestId('ItemCounter');
        expect(itemCounterDiv.length).toBe(4);

    });

    test('Should render ItemCounter with correct props', () => {
        render(<FirstStepApp/>);
        expect(mockItemCounter).toHaveBeenCalledTimes(4); //Se llama Spy a esta función
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'Objeto 1',
            quantity: 10,
        });
    });

});