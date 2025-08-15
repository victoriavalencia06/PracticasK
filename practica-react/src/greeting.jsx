import React from 'react';

//Componente funcional

function Greeting({ name, emoji }) {
    return <h1>Hola, {name}! {emoji}</h1>;
}

export default Greeting;