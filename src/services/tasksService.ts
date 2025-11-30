
export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const PAGE_SIZE = 10;

export async function fetchTodos(page: number): Promise<Todo[]> {
  const url = `${BASE_URL}/todos?_limit=${PAGE_SIZE}&_page=${page}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch todos: ${response.status}`);
  }

  const data: Todo[] = await response.json();
  return data;
}
