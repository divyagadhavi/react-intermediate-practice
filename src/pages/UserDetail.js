import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import "./UserDetail.css";

function UserDetail() {
  const { id } = useParams();

  const { data: user, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  if (loading) return <p>Loading user...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="user-container">
      <div className="user-box">
        <h1>{user.name}</h1>
        <p>{user.email}</p>
        <p>{user.phone}</p>
      </div>
    </div>
  );
}

export default UserDetail;
