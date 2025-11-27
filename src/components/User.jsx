import { useParams } from "react-router";
import { useEffect, useState } from "react";

export default function User() {
  const { username } = useParams();
  const [userData, setUserData] = useState({});
  useEffect(() => {
    fetch("/users.json")
      .then((data) => {
        return data.json();
      })
      .then((data) => {
        setUserData(data[username]);
      });
  }, [username]);
  return (
    <div>
      <h2>👤 User Profile: {username}</h2>
      <p>Name: {userData?.name}</p>
      <p>Age: {userData?.age}</p>
    </div>
  );
}
