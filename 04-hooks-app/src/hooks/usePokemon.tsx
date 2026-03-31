import { useEffect, useState } from "react";


interface Pokemon {
    id: number;
    name: string;
    imageUrl: string;
}

interface Props {
    id:number;
}

export const usePokemon = ({ id }: Props) => {

    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    //  Para crear usar un efecto que requiera una petición a una API lo mejor es usar una función asincrona y despues llamarlaen el useEffect
    const getPokemonById = async (id: number) => {
        setIsLoading(true);

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        setPokemon({
            id: data.id,
            name: data.name,
            imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        });

        setIsLoading(false);
    }

    useEffect(() => {
        getPokemonById(id);
    }, [id]);

    return {
        // Props
        isLoading,
        pokemon,

        // Computed / Actions
        formattedId: id.toString().padStart(3, '0'),
        // Methods
    }
}

