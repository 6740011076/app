'use client'
import { useEffect, useState } from "react"

interface DataItem {
  id: number;
}

const useFetch = <T extends DataItem>(url: string) => {
  const [data, setData] = useState<T[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(url);
      const result = await res.json();
      setData(result);
    };

    fetchData();
  }, [url]);

  return data;
};

interface UserType {
  id: number;
  name: string;
}

const User = () => {
  const url = "https://jsonplaceholder.typicode.com/users";
  const users = useFetch<UserType>(url);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};

interface TodoType {
  id: number;
  title: string;
}

const Todo = () => {
  const url = "https://jsonplaceholder.typicode.com/todos";
  const todos = useFetch<TodoType>(url);

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
};

const IndexPage = () => {
  return (
    <div>
      <User />
      <br />
      <Todo />
    </div>
  );
};

export default IndexPage;