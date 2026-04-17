// export default function Dashboard() {
//     const user = JSON.parse(localStorage.getItem("user"));

//     return (
//         <div>
//             <h1>Welcome {user?.name}</h1>
//         </div>
//     );
// }

export default function Dashboard() {
  const token = localStorage.getItem("token");

  return (
    <div className="h-screen flex items-center justify-center flex-col">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {token ? (
        <p className="mt-2 text-green-600">Logged in successfully 🎉</p>
      ) : (
        <p className="mt-2 text-red-600">No token found</p>
      )}
    </div>
  );
}