import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const [complaints, setComplaints] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    category: "",
    location: "",
    description: "",
  });

  const [chatInput, setChatInput] = useState("");
  const [showChat, setShowChat] = useState(false);

  const [chatMessages, setChatMessages] = useState([
    {
      sender: "AI",
      text: "Hello 👋 I am your AI Assistant. Ask me anything about complaints or this system.",
    },
  ]);

  // FETCH COMPLAINTS
  const fetchComplaints = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/complaints"
      );

      setComplaints(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT COMPLAINT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/complaints",
        {
          name: formData.name,
          email: formData.email,
          title: formData.title,
          category: formData.category,
          location: formData.location,
          description: formData.description,
        }
      );

      setComplaints((prev) => [...prev, response.data]);

      alert("Complaint Submitted Successfully ✅");

      setFormData({
        name: "",
        email: "",
        title: "",
        category: "",
        location: "",
        description: "",
      });
    } catch (error) {
      console.log(error);
      alert("Submission Failed ❌");
    }
  };

  // DELETE
  const deleteComplaint = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/complaints/${id}`);

      setComplaints(
        complaints.filter((complaint) => complaint._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  // MARK RESOLVED
  const markResolved = async (id) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/complaints/${id}`,
        {
          status: "Resolved",
        }
      );

      setComplaints(
        complaints.map((complaint) =>
          complaint._id === id ? response.data : complaint
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  // AI CHATBOT
  const handleChat = () => {
    if (!chatInput.trim()) return;

    const userMessage = {
      sender: "You",
      text: chatInput,
    };

    const lower = chatInput.toLowerCase();

    let aiResponse = "";

    if (
      lower.includes("hi") ||
      lower.includes("hello") ||
      lower.includes("hey")
    ) {
      aiResponse =
        "Hello 👋 How can I help you today?";
    } else if (
      lower.includes("can i ask anything")
    ) {
      aiResponse =
        "Yes 😊 You can ask about complaints, pending issues, resolved issues, complaint count, or this system.";
    } else if (
      lower.includes("what can you do")
    ) {
      aiResponse =
        "I can help track complaints, show pending/resolved complaints, and assist with this complaint system.";
    } else if (
      lower.includes("what are the complaints")
    ) {
      if (complaints.length === 0) {
        aiResponse =
          "No complaints are currently registered.";
      } else {
        aiResponse = complaints
          .map(
            (c, index) =>
              `${index + 1}. ${c.title} (${c.status})`
          )
          .join(" | ");
      }
    } else if (
      lower.includes("resolved")
    ) {
      const resolved = complaints.filter(
        (c) => c.status === "Resolved"
      );

      aiResponse =
        resolved.length === 0
          ? "No resolved complaints found."
          : `${resolved.length} complaint(s) are resolved.`;
    } else if (
      lower.includes("pending")
    ) {
      const pending = complaints.filter(
        (c) => c.status !== "Resolved"
      );

      aiResponse =
        pending.length === 0
          ? "No pending complaints found."
          : `${pending.length} complaint(s) are pending.`;
    } else {
      aiResponse =
        "I understand your question 😊 Please ask complaint-system related questions.";
    }

    const aiMessage = {
      sender: "AI",
      text: aiResponse,
    };

    setChatMessages((prev) => [
      ...prev,
      userMessage,
      aiMessage,
    ]);

    setChatInput("");
  };

  return (
    <div className="dashboard">

      {/* NAVBAR */}
      <div className="navbar">
        <div>
          <h1>🤖 Smart Complaint System</h1>
          <p>Smart Public Complaint Management</p>
        </div>

        <button className="logout-btn">
          Logout
        </button>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit}>

        <div className="grid">
          <input
            type="text"
            placeholder="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid">
          <input
            type="text"
            placeholder="Complaint Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            placeholder="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>

        <input
          type="text"
          placeholder="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <textarea
          placeholder="Complaint Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="submit-btn"
        >
          Submit Complaint
        </button>
      </form>

      {/* COMPLAINTS */}
      <h1 className="complaint-heading">
        Complaints
      </h1>

      {complaints.length === 0 ? (
        <p>No complaints found.</p>
      ) : (
        complaints.map((complaint) => (
          <div
            className="complaint-card"
            key={complaint._id}
          >
            <h2>{complaint.title}</h2>

            <p>
              <b>Name:</b> {complaint.name}
            </p>

            <p>
              <b>Category:</b> {complaint.category}
            </p>

            <p>
              <b>Location:</b> {complaint.location}
            </p>

            <p>
              <b>Status:</b> {complaint.status}
            </p>

            <p>{complaint.description}</p>

            <button
              className="resolve-btn"
              onClick={() =>
                markResolved(complaint._id)
              }
            >
              Mark Resolved
            </button>

            <button
              className="delete-btn"
              onClick={() =>
                deleteComplaint(complaint._id)
              }
            >
              Delete Complaint
            </button>
          </div>
        ))
      )}

      {/* CHAT ICON */}
      {!showChat && (
        <div
          className="chat-icon"
          onClick={() => setShowChat(true)}
        >
          🤖
        </div>
      )}

      {/* CHATBOX */}
      {showChat && (
        <div className="chatbox">

          <div className="chat-header">
            <h2>🤖 AI Assistant</h2>

            <button
              onClick={() =>
                setShowChat(false)
              }
            >
              ✖
            </button>
          </div>

          <input
            type="text"
            placeholder="Ask anything..."
            value={chatInput}
            onChange={(e) =>
              setChatInput(e.target.value)
            }
          />

          <button onClick={handleChat}>
            Ask AI
          </button>

          <div className="chat-messages">
            {chatMessages.map((msg, index) => (
              <div key={index}>
                <b>{msg.sender}: </b>
                {msg.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;