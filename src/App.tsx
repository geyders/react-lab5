// src/App.tsx
import React, { useState } from "react";
import UserCard from "./components/UserCard";
import "./App.css";

type Gender = "male" | "female";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  gender: Gender;
  age: number;
  position: string;
  photo: string;
  hobbies: string[];
}

const usersData: User[] = [
  {
    id: 1,
    firstName: "Олександр",
    lastName: "Іваненко",
    gender: "male",
    age: 25,
    position: "Frontend Developer",
    photo: "https://randomuser.me/api/portraits/men/10.jpg",
    hobbies: ["Програмування", "Подорожі", "Читання"],
  },
  {
    id: 2,
    firstName: "Марія",
    lastName: "Ковальчук",
    gender: "female",
    age: 19,
    position: "UI/UX Designer",
    photo: "https://randomuser.me/api/portraits/women/12.jpg",
    hobbies: ["Малювання", "Йога", "Фільми"],
  },
  {
    id: 3,
    firstName: "Іван",
    lastName: "Петренко",
    gender: "male",
    age: 35,
    position: "Backend Developer",
    photo: "https://randomuser.me/api/portraits/men/15.jpg",
    hobbies: ["Книги", "Шахи", "Музика"],
  },
  {
    id: 4,
    firstName: "Анна",
    lastName: "Сидоренко",
    gender: "female",
    age: 28,
    position: "QA Engineer",
    photo: "https://randomuser.me/api/portraits/women/22.jpg",
    hobbies: ["Волейбол", "Танці", "Піші прогулянки"],
  },
  {
    id: 5,
    firstName: "Петро",
    lastName: "Гнатюк",
    gender: "male",
    age: 21,
    position: "DevOps",
    photo: "https://randomuser.me/api/portraits/men/35.jpg",
    hobbies: ["Геймінг", "Риболовля"],
  },
  {
    id: 6,
    firstName: "Ольга",
    lastName: "Литвин",
    gender: "female",
    age: 32,
    position: "Project Manager",
    photo: "https://randomuser.me/api/portraits/women/34.jpg",
    hobbies: ["Читання", "Подорожі", "Фотографія"],
  },
  {
    id: 7,
    firstName: "Сергій",
    lastName: "Мельник",
    gender: "male",
    age: 27,
    position: "Fullstack Developer",
    photo: "https://randomuser.me/api/portraits/men/45.jpg",
    hobbies: ["Спорт", "Програмування", "Настільні ігри"],
  },
  {
    id: 8,
    firstName: "Катерина",
    lastName: "Бондаренко",
    gender: "female",
    age: 24,
    position: "HR Specialist",
    photo: "https://randomuser.me/api/portraits/women/40.jpg",
    hobbies: ["Малювання", "Плавання", "Йога"],
  },
  {
    id: 9,
    firstName: "Дмитро",
    lastName: "Козак",
    gender: "male",
    age: 30,
    position: "Mobile Developer",
    photo: "https://randomuser.me/api/portraits/men/50.jpg",
    hobbies: ["Музика", "Футбол", "Кіно"],
  },
  {
    id: 10,
    firstName: "Наталія",
    lastName: "Федоренко",
    gender: "female",
    age: 26,
    position: "Content Manager",
    photo: "https://randomuser.me/api/portraits/women/55.jpg",
    hobbies: ["Фотографія", "Подорожі", "Читання"],
  },
];

export default function App() {
  const [filter, setFilter] = useState<"all" | Gender>("all");

  const filteredUsers = usersData.filter(
    (u) => filter === "all" || u.gender === filter
  );

  return (
    <div className="container">
      <div className="App">
        <h1>Лабораторна №5 — Список користувачів</h1>

        <div className="toolbar">
          <button onClick={() => setFilter("all")}>Всі</button>
          <button onClick={() => setFilter("male")}>Чоловіки</button>
          <button onClick={() => setFilter("female")}>Жінки</button>
        </div>

        {filteredUsers.length === 0 ? (
          <p>Список юзерів пустий</p>
        ) : (
          <div className="users-grid">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
