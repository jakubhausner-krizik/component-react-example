import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks }) {
    if (tasks.length === 0) {
        return <p>Zatím žádné úkoly.</p>;
    }

    return (
        <ul>
            {
                tasks.map((task, index) => (
                    <TaskItem key={index} task={task}/>
                ))
            }
        </ul>
    );
}
