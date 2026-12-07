import { useState } from 'react';

export default function TaskForm({ onAdd }) {
    const [text, setText] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        onAdd(text);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                onChange={event => setText(event.target.value)}
            />
            <button type="submit">Přidat</button>
        </form>
    );
}
