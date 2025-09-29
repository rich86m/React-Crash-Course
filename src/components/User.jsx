function User({ id, name, email, username }) {
  return (
    <div
      
      style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
    >
      <div>{id}</div>
      <div>{name}</div>
      <div>{email}</div>
      <div>{username}</div>
    </div>
  );
}

export default User;
