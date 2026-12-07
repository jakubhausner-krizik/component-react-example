import { useState } from 'react';

export default function TaskForm({ onAdd }) {
    const [text, setText] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        onAdd(text);
        setText('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={text}
                onChange={event => setText(event.target.value)}
            />
            <button type="submit">Přidat</button>
        </form>
    );
}
