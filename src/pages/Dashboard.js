import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard({ token }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(res.data);
      } catch (err) {
        console.log(err.response.data);
      }
    };
    fetchUser();
  }, [token]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}
