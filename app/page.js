import { useState } from 'react';


function Header({ title }) {
    console.log(title);
    return <h1>title</h1>;
}

export default function HomePage() {
    
}

function HomePage() {
    const names = ['Ada Lovelace', 'Grace Hopper', 'Margaret Hamilton'];

    const [likes, setLikes] = useState(0);

    function HandleClick() {
        setLikes(likes + 1);
    }


    return (
        <div>
            <Header title="Develop. Preview. Ship." />
            <ul>
                {names.map((name) => (
                    <li key={name}>{name}</li>
                ))}
            </ul>
            <button onClick={HandleClick}>Like({likes})</button>
        </div>
    );
}

root.render(
    <HomePage />);