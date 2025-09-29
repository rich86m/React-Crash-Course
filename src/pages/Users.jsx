import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Axios from "axios";

function Users() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      const { data } = await Axios.get(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );
      setUser(data);
    }
    fetchUser();
  }, [id]);

  if (!user) return <h1>Loading...</h1>;

  return (
    <div>
        <Link to="/">Go Back</Link>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Username: {user.username}</p>
    </div>
  );
}

export default Users;
