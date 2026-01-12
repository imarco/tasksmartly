import { Button } from '@/components/ui/button';
import { useTaskStore } from '@/stores/taskStore';

export function HomePage() {
  const { tasks, addTask } = useTaskStore();

  const handleAddTask = () => {
    addTask({
      title: 'New Task',
      description: 'Task description',
      status: 'pending',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container flex h-16 items-center px-4">
          <h1 className="text-2xl font-bold text-primary">TaskSmartly</h1>
        </div>
      </header>

      <main className="container py-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Your Tasks</h2>
          <Button onClick={handleAddTask}>Add Task</Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tasks.length === 0 ? (
            <div className="col-span-full rounded-lg border border-dashed p-8 text-center">
              <p className="text-muted-foreground">No tasks yet. Create your first task!</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="rounded-lg border bg-card p-4 shadow-sm">
                <h3 className="font-semibold">{task.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>
                <span className="mt-2 inline-block rounded-full bg-secondary px-2 py-1 text-xs">
                  {task.status}
                </span>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
