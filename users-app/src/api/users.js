import { users } from '../data/users';


function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function getData() {
  const url = "https://randomuser.me/api/?results=5";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result.results);
    return result.results
  } catch (error) {
    console.error(error.message);
  }
}


export function fetchUsers() {
  return new Promise((resolve) => setTimeout(() => resolve(getData()), 300));
}
