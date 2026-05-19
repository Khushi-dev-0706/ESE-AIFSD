const ComplaintCard = ({ complaint, updateStatus, deleteComplaint }) => {
  return (
    <div className="card">
      <h2>{complaint.title}</h2>

      <p>{complaint.description}</p>

      <br />

      <p>
        <strong>Category:</strong> {complaint.category}
      </p>

      <p>
        <strong>Location:</strong> {complaint.location}
      </p>

      <div
        className={`status ${
          complaint.status === "Resolved"
            ? "resolved"
            : "pending"
        }`}
      >
        {complaint.status}
      </div>

      {complaint.aiAnalysis && (
        <div className="ai-box">
          {complaint.aiAnalysis}
        </div>
      )}

      <div className="flex" style={{ marginTop: "20px" }}>
        <button
          onClick={() => updateStatus(complaint._id)}
        >
          Resolve
        </button>

        <button
          onClick={() => deleteComplaint(complaint._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ComplaintCard;