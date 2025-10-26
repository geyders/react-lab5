// src/components/UserCard.tsx
import React from "react";
import "./UserCard.css";

interface User {
  firstName: string;
  lastName: string;
  gender: "male" | "female";
  age: number;
  position: string;
  photo: string;
  hobbies: string[];
}

interface Props {
  user: User;
}

const UserCard: React.FC<Props> = ({ user }) => {
  const cardStyle = {
    backgroundColor: user.age > 30 ? "#d1e7dd" : "#f8d7da",
  };

  return (
    <div className="user-card" style={cardStyle}>
      <img src={user.photo} alt={user.firstName} />
      <h2>
        {user.firstName} {user.lastName}
      </h2>
      <p>Стать: {user.gender === "male" ? "Чоловік" : "Жінка"}</p>
      {user.age > 18 && <p>Вік: {user.age}</p>}
      <p>Посада: {user.position}</p>

      <h4>Хобі:</h4>
      <ul>
        {user.hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserCard;
