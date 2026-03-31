import { useEffect, useState } from "react";

    const colors = {
        red: 'bg-red-500 animate-pulse',
        yellow: 'bg-yellow-500 animate-pulse',
        green: 'bg-green-500 animate-pulse',
    }

    // Type lo podemos usar para definir avlores primitivos, uniones de tipos, tipos literales, etc.
    // type TrafficLightColor = 'red' | 'yellow' | 'green';

    // Podemos usar type con un keyof para evitar divagaciones de tipos literales
    // keyof nos ayuda por sí en un futuro queremos agregar más colores
    type TrafficLightColor = keyof typeof colors;

export const TrafficLightWithEffect = () => {

    const [light, setLight] = useState<TrafficLightColor>('red');
    const [countdown, setCountdown] = useState(5);

    // Podemos usar useEffect con un callback
    //     useEffect(() => {
    //     console.log({countdown});
    //     setInterval(() => {
    //         setCountdown( prev => prev - 1 );
    //     }, 1000)
    // }, [countdown]);
    // Sin embargo podemos causar un bucle infinito y problemas de rendimiento si no controlamos bien las dependencias del useEffect, 
    // en este caso el countdown, ya que cada vez que se actualiza el countdown se vuelve a ejecutar el useEffect y se crea un nuevo intervalo, 
    // lo que hace que el countdown se actualice más rápido de lo esperado.

    // Este useEffect solo es para contador
    useEffect(() => {
        // Esta condición ayuda a detener el countdown en 0
        if(countdown === 0) return;

        const intervalId = setInterval(() => {
            console.log({countdown});
            setCountdown( prev => prev - 1 );
        }, 1000);

        return () => {
            // console.log('Limpiando intervalo');
            clearInterval(intervalId);
        }

    }, [countdown]);

    // Este useEffect es para cambiar el color del semáforo
    useEffect(() => {

        if(countdown === 0) {
            setCountdown(5);
            if(light === 'red') {
                setLight('green');
                return;
            }
            if(light === 'green') {
                setLight('yellow');
                return;
            }
            if(light === 'yellow') {
                setLight('red');
                return;
            }
        }

    }, [countdown, light]);



    return (
        <div className="min-h-screen bg-linear-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
            <div className="flex flex-col items-center space-y-8">

                <h1 className="text-white text-3xl font-thin">Semaforo con useEffect</h1>
                <h2 className="text-white text-xl"> Countdown {countdown}</h2>

                <div className="w-64 bg-gray-700 rounded-full h-2"> 
                    <div className="bg-blue-500 h-2 rounded-full transition-all duration-1000 ease-linear" style={{ width: `${(countdown / 5) * 100}%` }}>
                    </div>
                </div>

                <div className={`w-32 h-32 ${ light == 'red' ? colors[light] : 'bg-gray-500' } rounded-full`}></div>
                <div className={`w-32 h-32 ${ light == 'yellow' ? colors[light] : 'bg-gray-500' } rounded-full`}></div>
                <div className={`w-32 h-32 ${ light == 'green' ? colors[light] : 'bg-gray-500' } rounded-full`}></div>

            </div>
        </div>
    );
};