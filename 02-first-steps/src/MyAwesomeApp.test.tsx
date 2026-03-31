import { describe, expect, test } from "vitest";
import { render,screen } from "@testing-library/react";
import { MyAwesomeApp } from "./myAwesomeApp";

//Nombrar componente a probar
describe('MyAwesomeApp',   ()  => {
    test('Should render first and last name', () => {

        //Esta opción de llamar a los componentes para test es útil pero no necesaria
        // const shows = render(<MyAwesomeApp/>);
        // console.log(shows);

        //Esta expresión es única de Vite
        render(<MyAwesomeApp/>);
        screen.debug();

        //Ejemplos
        //const { container } = render(<MyAwesomeApp/>);
        //Obtiene todo le Elemento HTML
        // console.log(container.innerHTML);

        // const h1 = container.querySelector('h1');
        // const h3 = container.querySelector('h3');

        //toContain evita errores al buscar algo en especifico, sí este está en algun contenido extenso
        // expect(h1?.innerHTML).toContain('Tania');
        // expect(h3?.innerHTML).toContain('Luna');

        //En esta llamada nos mandará error: Found multiple elements with the role "heading"
        // const h1 = screen.getByRole('heading', {
        //     level: 1,
        // });

        //console.log(h1.innerHTML);


        //Para este ejemplo debemos ingresar en nustro elemento un data-testid="first-name-title" para poder encontrarlo
        const h1 = screen.getByTestId('first-name-title');
        expect(h1.innerHTML).toContain('Tania');
        
    });

    //El Snapshot toma una 'foto' de la aplicación y hace comparativas en los cambios del test
    //Usar el Snapshot debe usarse SÍ Y SOLO SÍ la aplicación no tendra cambios extremos en el HTML o afines
    //Esto crea un file con extención snap que va hacia el repositorio
    test('Should match snapshot', () =>  {
        const { container } = render(<MyAwesomeApp/>);
        expect(container).toMatchSnapshot();
    });
    test('Should match snapshot', () =>  {
        render(<MyAwesomeApp/>);
        expect(screen.getByTestId('div-app')).toMatchSnapshot();
    });
});