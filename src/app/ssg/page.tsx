export default async function SSGPage() {
  console.log("SSG PAGE EXECUTED");

  const users = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "force-cache",
  }).then((res) => res.json());

  return (
    <>
      <h1>SSG Page</h1>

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
