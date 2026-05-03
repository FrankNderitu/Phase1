import { useState, useEffect } from "react";

function App() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [newProject, setNewProject] = useState({
    title: "",
    category: "",
    description: "",
    image: ""
  });

  // Load projects
  useEffect(() => {
    const saved = localStorage.getItem("projects");
    if (saved) {
      setProjects(JSON.parse(saved));
    } else {
      const defaults = [
        { id: 1, title: "Luxora Brand Design", category: "Branding", image: "https://picsum.photos/id/1015/600/400", description: "Luxury brand identity project." },
        { id: 2, title: "Shopping Website", category: "Web Development", image: "https://picsum.photos/id/201/600/400", description: "E-commerce website." }
      ];
      setProjects(defaults);
      localStorage.setItem("projects", JSON.stringify(defaults));
    }
  }, []);

  const filtered = projects.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));

  const addNew = (e) => {
    e.preventDefault();
    const project = { id: Date.now(), ...newProject };
    const all = [...projects, project];
    setProjects(all);
    localStorage.setItem("projects", JSON.stringify(all));
    setNewProject({ title: "", category: "", description: "", image: "" });
    setShowForm(false);
    alert("Project added!");
  };

  return (
    <div style={{ padding: "30px", backgroundColor: "#0f172a", minHeight: "100vh", color: "white" }}>
      <h1 style={{ textAlign: "center", fontSize: "38px" }}>My Creative Portfolio</h1>

      <div style={{ textAlign: "center", margin: "30px 0" }}>
        <button onClick={() => setShowForm(!showForm)} style={{ padding: "12px 24px", fontSize: "17px", background: "#2563eb", border: "none", borderRadius: "8px" }}>
          {showForm ? "Cancel" : "+ Add New Project"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={addNew} style={{ maxWidth: "500px", margin: "0 auto 40px", background: "#1e2937", padding: "25px", borderRadius: "10px" }}>
          <input type="text" placeholder="Title" value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} required style={{width: "100%", marginBottom: "12px", padding: "10px"}} />
          <input type="text" placeholder="Category" value={newProject.category} onChange={e => setNewProject({...newProject, category: e.target.value})} required style={{width: "100%", marginBottom: "12px", padding: "10px"}} />
          <textarea placeholder="Description" value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} required style={{width: "100%", marginBottom: "12px", padding: "10px", height: "70px"}} />
          <input type="text" placeholder="Image URL" value={newProject.image} onChange={e => setNewProject({...newProject, image: e.target.value})} style={{width: "100%", marginBottom: "20px", padding: "10px"}} />
          <button type="submit" style={{ padding: "12px 30px", background: "#22c55e", border: "none", borderRadius: "8px" }}>Save Project</button>
        </form>
      )}

      <input 
        type="text" 
        placeholder="Search..." 
        value={searchTerm} 
        onChange={e => setSearchTerm(e.target.value)}
        style={{ display: "block", margin: "0 auto 30px", width: "90%", maxWidth: "600px", padding: "14px" }}
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
        {filtered.map(p => (
          <div key={p.id} style={{ background: "#1e2937", padding: "20px", borderRadius: "10px" }}>
            <img src={p.image} alt="" style={{ width: "100%", borderRadius: "8px" }} />
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p><strong>Category:</strong> {p.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;