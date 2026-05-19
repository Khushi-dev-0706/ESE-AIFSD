import { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";

const Dashboard = () => {
  const [complaints, setComplaints] =
    useState([]);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      title: "",
      category: "",
      location: "",
      description: "",
    });

  const [chatInput, setChatInput] =
    useState("");

  const [chatMessages, setChatMessages] =
    useState([
      {
        sender: "AI",
        text: "Hello 👋 I am your AI Assistant.",
      },
    ]);

  // FETCH COMPLAINTS
  const fetchComplaints = async () => {
    try {
      const res = await API.get(
        "/complaints"
      );

      setComplaints(res.data);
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
      [e.target.name]:
        e.target.value,
    });
  };

  // SUBMIT COMPLAINT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/complaints",
        formData
      );

      alert(
        "Complaint submitted successfully"
      );

      setFormData({
        name: "",
        email: "",
        title: "",
        category: "",
        location: "",
        description: "",
      });

      fetchComplaints();
    } catch (error) {
      console.log(error);

      alert(
        "Error submitting complaint"
      );
    }
  };

  // DELETE COMPLAINT
const deleteComplaint = async (id) => {
  try {
    await API.delete(
      `/complaints/${id}`
    );

    fetchComplaints();
  } catch (error) {
    console.log(error);
  }
};

// MARK RESOLVED
const markResolved = async (id) => {
  try {
    await API.put(
      `/complaints/${id}`,
      {
        status: "Resolved",
      }
    );

    fetchComplaints();
  } catch (error) {
    console.log(error);
  }
};

  // CHATBOT
  const handleChat = () => {
  if (!chatInput.trim()) return;

  const userMessage = {
    sender: "You",
    text: chatInput,
  };

  let aiResponse = "";

  const lower =
    chatInput.toLowerCase();

  // ANALYTICS
  if (
    lower.includes("total complaints")
  ) {
    aiResponse = `There are currently ${complaints.length} complaints in the system.`;
  } else if (
    lower.includes("resolved")
  ) {
    const resolved =
      complaints.filter(
        (c) =>
          c.status === "Resolved"
      ).length;

    aiResponse = `${resolved} complaints are resolved.`;
  } else if (
    lower.includes("pending")
  ) {
    const pending =
      complaints.filter(
        (c) =>
          c.status === "Pending"
      ).length;

    aiResponse = `${pending} complaints are pending.`;
  } else if (
    lower.includes("water")
  ) {
    const waterComplaints =
      complaints.filter((c) =>
        c.category
          .toLowerCase()
          .includes("water")
      );

    aiResponse = `There are ${waterComplaints.length} water related complaints.`;
  } else if (
    lower.includes("electric")
  ) {
    const electricComplaints =
      complaints.filter((c) =>
        c.category
          .toLowerCase()
          .includes(
            "electrical"
          )
      );

    aiResponse = `There are ${electricComplaints.length} electrical complaints.`;
  } else if (
    lower.includes("most common")
  ) {
    const categories = {};

    complaints.forEach((c) => {
      categories[c.category] =
        (categories[
          c.category
        ] || 0) + 1;
    });

    let max = 0;
    let topCategory = "";

    for (let key in categories) {
      if (
        categories[key] > max
      ) {
        max = categories[key];
        topCategory = key;
      }
    }

    aiResponse = `Most common complaint category is "${topCategory}" with ${max} complaints.`;
  } else {
    aiResponse =
      "I can analyze complaint data. Ask things like: total complaints, pending complaints, resolved complaints, water complaints, electrical complaints, or most common category.";
  }

  const aiMessage = {
    sender: "AI",
    text: aiResponse,
  };

  setChatMessages([
    ...chatMessages,
    userMessage,
    aiMessage,
  ]);

  setChatInput("");
};

  return (
    <div className="dashboard">
      <h1>
        Smart Complaint System
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="complaint-form"
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Complaint Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Complaint Description"
          value={
            formData.description
          }
          onChange={handleChange}
          required
        />

        <button type="submit">
          Submit Complaint
        </button>
      </form>

      {/* COMPLAINTS */}
      <div className="complaints-section">
        <h2>Complaints</h2>

        {complaints.length === 0 ? (
          <p>
            No complaints found.
          </p>
        ) : (
          complaints.map(
  (complaint, index) => (
    <div
      key={index}
      className="complaint-card"
    >
      <h3>{complaint.title}</h3>

      <p>
        <b>Name:</b>{" "}
        {complaint.name}
      </p>

      <p>
        <b>Category:</b>{" "}
        {complaint.category}
      </p>

      <p>
        <b>Location:</b>{" "}
        {complaint.location}
      </p>

      <p>
        <b>Description:</b>{" "}
        {
          complaint.description
        }
      </p>

      <p>
        <b>Status:</b>{" "}
        {complaint.status}
      </p>

      <div
        style={{
          marginTop: "15px",
          display: "flex",
          gap: "10px",
        }}
      >
        <button
          onClick={() =>
            markResolved(
              complaint._id
            )
          }
        >
          Resolve
        </button>

        <button
          onClick={() =>
            deleteComplaint(
              complaint._id
            )
          }
        >
          Delete
        </button>
      </div>
    </div>
  )
)
        )}
      </div>

      {/* CHATBOT */}
      <div className="chatbot">
        <h2>🤖 AI Assistant</h2>

        <div className="chat-box">
          {chatMessages.map(
            (msg, index) => (
              <div key={index}>
                <b>
                  {msg.sender}:
                </b>{" "}
                {msg.text}
              </div>
            )
          )}
        </div>

        <input
          type="text"
          placeholder="Ask anything..."
          value={chatInput}
          onChange={(e) =>
            setChatInput(
              e.target.value
            )
          }
        />

        <button onClick={handleChat}>
          Ask AI
        </button>
      </div>
    </div>
  );
};

export default Dashboard;