import { useState } from "react";

const initialStudents = [
  { id: 1, name: "Rahul" },
  { id: 2, name: "Priya" },
  { id: 3, name: "Aman" },
];

export default function App() {
  const [students, setStudents] = useState(initialStudents);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      alert("Please enter student name");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
    };

    setStudents([...students, newStudent]);
    setName("");
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.fullName);
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedStudents = students.map((student) =>
      student.id === editId ? { ...student, name: name } : student
    );

    setStudents(updatedStudents);
    setEditId(null);
    setName("");
  };

  const handleDelete = (id) => {
    const filteredStudents = students.filter(
      (student) => student.id !== editId
    );

    setStudents(filteredStudents);
  };

  return (
    <div style={styles.container}>
      <h1>Student Manager</h1>
      <p>Add, edit and delete student names.</p>

      <form
        onSubmit={editId ? handleUpdate : handleSubmit}
        style={styles.form}
      >
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <h3>Total Students: {students.length}</h3>

      <div>
        {students.map((student) => (
          <div key={student.id} style={styles.student}>
            <span>{student.name}</span>

            <div>
              <button
                type="button"
                onClick={() => handleEdit(student)}
                style={styles.editButton}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDelete(student.id)}
                style={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "60px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  button: {
    padding: "10px 15px",
    background: "#222",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  student: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    border: "1px solid #eee",
    marginTop: "10px",
    borderRadius: "5px",
  },
  editButton: {
    marginRight: "8px",
    padding: "6px 10px",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "6px 10px",
    color: "white",
    background: "red",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
