import {Pokemon} from "@/model/pokemon";
import {useEffect, useState} from "react";
import {Image, Text, View} from "react-native";

export default function Index() {
    //TODO: Stocker le pokemon
    const [pokemon, setPokemon] = useState<Pokemon | null>(null)

    //TODO : Récupérer un pokemon aléatoire depuis l'API Pokeapi
    useEffect(() => {
        const randomId = Math.floor(Math.random() * 500);
        fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        }).then(res => res.json()).then(pokemon => setPokemon(pokemon));
    }, []);



    //TODO: Afficher le pokemon
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
        <Image source={{uri: pokemon?.sprites.front_default}} style={{width: 200, height: 200}} />
        <Text style={{fontSize: 16}}>{pokemon?.name}</Text>
    </View>
  );
}
