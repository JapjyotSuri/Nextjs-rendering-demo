export default async function SSRPage() {
  console.log("SSR PAGE EXECUTED");

  const users = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  }).then((res) => res.json());

  return (
    <>
      <h1>SSR Page</h1>

      <p>
        Rendered at:
        {new Date().toLocaleTimeString()}
      </p>

      {users.map((user: any) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}
