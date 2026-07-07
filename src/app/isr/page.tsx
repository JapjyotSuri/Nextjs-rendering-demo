export const revalidate = 10;

export default async function ISRPage() {
  console.log("ISR PAGE EXECUTED");

  const users = await fetch("https://jsonplaceholder.typicode.com/users").then(
    (res) => res.json(),
  );

  return (
    <>
      <h1>ISR Page</h1>

      <p>
        Generated at:
        {new Date().toLocaleTimeString()}
      </p>

      {users.map((user: any) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}
