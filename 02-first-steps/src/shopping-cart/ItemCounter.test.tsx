import { fireEvent, getAllByRole, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ItemCounter } from "./itemCounter";

describe('ItemCounter', () => {

    test('Should render with default values', () => {

        //Se nombra el name como una const que al cambiar puede mantenerse
        const name = 'Test item';

        //Se puede nombrar como texto y puede buscarse en el expect buscando el string name ej:name="Test"
        //Sin embargo se hace poco mantenible y poco fiable al hacer cambios
        render(<ItemCounter name = { name }/>);

        screen.debug();
        expect( screen.getByText(name)).toBeDefined();
        expect( screen.getByText(name)).not.toBeNull();

    });
    test('Should render with custom quantity', () => {

        const name = 'Test item';
        const quantity = 10;

        render(<ItemCounter name={name} quantity={quantity} />);

        screen.debug();
        expect( screen.getByText(quantity)).toBeDefined();

    });

    test('Should increase count when +1 btn clicked', () => {
        render(<ItemCounter name={'Test item'} quantity={1} />);

        //Podemos desestructurar los elementos al declararlos en las variables
        //Ej: const [buttonAdd, buttonSubtract] = screen.getAllByRole('button');

        const [buttonAdd] = screen.getAllByRole('button');
        console.log(buttonAdd.innerHTML);

        fireEvent.click(buttonAdd);

        expect(screen.getByText('2')).toBeDefined();
    });


    test('Should decrease count when -1 btn clicked', () =>{
        const quantity = 5;
        render(<ItemCounter name={'Test item'} quantity={quantity} />);
        const [buttonAdd, buttonSubtract] = screen.getAllByRole('button');
        console.log(buttonSubtract.innerHTML);

        fireEvent.click(buttonSubtract);

        expect(screen.getByText('4')).toBeDefined();

    });
    test('Should not decrease count when -1 btn clicked and quantity is 1', () =>{
        const quantity = 2;
        render(<ItemCounter name={'Test item'} quantity={quantity} />);
        const [buttonAdd, buttonSubtract] = screen.getAllByRole('button');
        console.log(buttonSubtract.innerHTML);

        fireEvent.click(buttonSubtract);

        expect(screen.getByText('1')).toBeDefined();

    });

    test('Should change color when count is 1', () =>{

        const quantity = 1;
        const name = 'Test item'
        render(<ItemCounter name={name} quantity={quantity} />);

        const itemText = screen.getByText(name);
        console.log(itemText.style.color);
        expect(itemText.style.color).toBe('red');

    });
});