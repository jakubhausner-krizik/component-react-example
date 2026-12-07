import { useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';

export default function App() {
    const [tasks, setTasks] = useState([]);

    function addTask(text) {
        setTasks([...tasks, text]);
    }

    return (
        <main>
            <TaskForm onAdd={addTask} />
            <TaskList tasks={tasks} />
        </main>
    );
}
