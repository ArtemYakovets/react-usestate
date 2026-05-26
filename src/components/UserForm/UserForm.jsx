import { useState } from "react";
import "./UserForm.css";

function UserForm() {

  const [formData, setFormData] = useState({
  name: "Артем",
  surname: "Яковець",
  groupCode: "КН24002б",
  email: "kn24-a.yakovets@nubip.edu.ua"
});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  return (
    <div className="container">

      <h1>Лабораторна робота №13</h1>

      <form className="form">

        <input
          type="text"
          name="name"
          placeholder="Ім'я"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="surname"
          placeholder="Прізвище"
          value={formData.surname}
          onChange={handleChange}
        />

        <input
          type="text"
          name="groupCode"
          placeholder="Код групи"
          value={formData.groupCode}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Електронна пошта"
          value={formData.email}
          onChange={handleChange}
        />

      </form>

      <div className="result">

        <h2>Введені дані:</h2>

        <ul>
          <li><b>Ім'я:</b> {formData.name}</li>
          <li><b>Прізвище:</b> {formData.surname}</li>
          <li><b>Код групи:</b> {formData.groupCode}</li>
          <li><b>Email:</b> {formData.email}</li>
        </ul>

      </div>

    </div>
  );
}

export default UserForm;