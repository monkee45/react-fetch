import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function User() {
  const { username } = useParams();

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; // prevents setting state after unmount

    setLoading(true);
    setError(null);

    fetch("/users.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (!data[username]) {
          throw new Error(`User "${username}" not found`);
        }
        if (isMounted) {
          setUserData(data[username]);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [username]);

  // Loading state
  if (loading) {
    return <p>Loading user…</p>;
  }

  // Error state
  if (error) {
    return <p style={{ color: "red" }}>Error: {error}</p>;
  }

  return (
    <div>
      <h2>👤 User Profile: {username}</h2>
      <p>Name: {userData?.name}</p>
      <p>Age: {userData?.age}</p>
    </div>
  );
}
