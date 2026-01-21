import { useEffect, useState } from "react";
import { app } from "./firebase";
import { ref, push, onValue, remove, update, getDatabase } from "firebase/database";

function App() {

  let db = getDatabase(app);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);



  
  useEffect(() => {
    const studentRef = ref(db, "students");
    onValue(studentRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const arr = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setStudents(arr);
      } else {
        setStudents([]);
      }
    });
  }, []);

  
  const submitHandler = async () => {
    if (!name || !age || !city) {
      alert("All fields required");
      return;
    }

    if (editId) {
      await update  (ref(db, "students/" + editId), {
        name,
        age,
        city,
      });
      setEditId(null);
    } else {
      await push(ref(db, "students"), {
        name,
        age,
        city,
      });
    }

    setName("");
    setAge("");
    setCity("");
  };

  
  const deleteHandler = (id) => {
    remove(ref(db, "students/" + id));
  };

  
  const editHandler = (item) => {
    setEditId(item.id);
    setName(item.name);
    setAge(item.age);
    setCity(item.city);
  };
return (
  <div className="min-h-screen bg-zinc-100 flex flex-col items-center p-6">

    <h1 className="text-3xl font-bold mb-6 text-zinc-800">
      Firebase Student App
    </h1>

    {/* Form */}
    <div className="bg-white p-5 rounded-lg shadow w-full max-w-sm mb-8">
      <div className="flex flex-col gap-3">

        <input
          className="border px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-black"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-black"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          className="border px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-black"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button
          onClick={submitHandler}
          className="bg-black text-white py-2 rounded hover:bg-zinc-800"
        >
          {editId ? "Update" : "Submit"}
        </button>

      </div>
    </div>

    {/* Cards */}
    <div className="flex flex-wrap gap-4 justify-center">
      {students.map((item) => (
        <div
          key={item.id}
          className="bg-white border rounded-lg p-4 w-64 shadow-sm"
        >
          <p className="font-semibold">Name: {item.name}</p>
          <p className="text-sm text-zinc-600">Age: {item.age}</p>
          <p className="text-sm text-zinc-600 mb-3">City: {item.city}</p>

        <div className="flex justify-between text-sm">
  <button
    onClick={() => editHandler(item)}
    className="px-3 py-1 border-2 border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition"
  >
    Update
  </button>

  <button
    onClick={() => deleteHandler(item.id)}
    className="px-3 py-1 border-2 border-red-600 text-red-600 rounded-md hover:bg-red-600  hover:text-white transition"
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
export default App;
