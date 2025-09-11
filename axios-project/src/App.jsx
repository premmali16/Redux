
import { useEffect, useState } from "react";
import "./APP.css";
import { getpost, deletepost, addpost, updatepost } from "./API/Api.jsx";

function App() {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    username: ""
  });
  const [editingId, setEditingId] = useState(null); // ✅ Track edit mode

  // ✅ Fetch all data
  const getpostdata = async () => {
    const response = await getpost();
    console.log(response.data);
    setData(response.data);
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    try {
      const res = await deletepost(id);
      if (res.status === 200) {
        const filteredData = data.filter((item) => item.id !== id);
        setData(filteredData);
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  // ✅ Add or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update existing
        const res = await updatepost(editingId, formData);
        if (res.status === 200) {
          const updatedData = data.map((item) =>
            item.id === editingId ? res.data : item
          );
          setData(updatedData);
          setEditingId(null); // Exit edit mode
        }
      } else {
        // Add new
        const res = await addpost(formData);
        if (res.status === 201) {
          setData([...data, res.data]);
        }
      }

      // Reset form after submit
      setFormData({
        name: "",
        email: "",
        phone: "",
        username: ""
      });
    } catch (error) {
      console.error("Error submitting post:", error);
    }
  };

  // ✅ Edit
  const handleEdit = (id) => {
    const editdata = data.find((item) => item.id === id);
    setFormData({
      name: editdata.name,
      email: editdata.email,
      phone: editdata.phone,
      username: editdata.username
    });
    setEditingId(id); // Switch to edit mode
  };

  useEffect(() => {
    getpostdata();
  }, []);

  return (
    <>
      <h1>Axios Project</h1>
      <section>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            type="text"
            placeholder="Phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
          />

          {/* Button changes dynamically */}
          <button type="submit">
            {editingId ? "UPDATE" : "ADD"}
          </button>
        </form>
      </section>

      <section className="table-section">
        <table className="data-table">
          <thead>
            <tr>
              <th>Sr.No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Username</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item,index) => (
              <tr key={item.id}>
                <td data-label="Sr.No">{index + 1}</td>
                <td data-label="Name">{item.name}</td>
                <td data-label="Email">{item.email}</td>
                <td data-label="Phone">{item.phone}</td>
                <td data-label="Username">{item.username}</td>
                <td data-label="Actions">
                  <button onClick={() => handleEdit(item.id)} className="action-button edit-button">EDIT</button>
                  <button onClick={() => handleDelete(item.id)} className="action-button delete-button">DELETE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

export default App;
