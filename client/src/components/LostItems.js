import React, { useState } from "react";
import axios from "axios";
import config from "./config";
import Spinner from "./Spinner";

const Base_URL = config.baseURL;

const LostItems = (props) => {
  const { item } = props;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [userName, setUserName] = useState("");
  const [userMobile, setUserMobile] = useState("");
  const [userHostel, setUserHostel] = useState("");
  const [proofOfClaim, setProofOfClaim] = useState("");

  const boxStyle = {
    border: "1px solid #ccc",
    padding: "10px",
    borderRadius: "5px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    margin: "10px",
    display: "flex",
    flexDirection: "column",
  };

  const btnStyle = {
    background: 'linear-gradient(135deg, #1E2D2F 0%, #2C4147 100%)',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  const btnStyleSubmit = {
    background: 'linear-gradient(135deg, #1E2D2F 0%, #2C4147 100%)',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  const inputStyle = {
    width: "90%",
    height: "15px",
    marginBottom: "5px",
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  };

  const imageStyle = {
    width: "100%",
    maxHeight: "500px",
    margin: "5px",
    maxWidth: "100%",
  };

  if (window.matchMedia("(min-width: 768px)").matches) {
    imageStyle.maxWidth = "40%";
  }

  const closeButtonStyle = {
    cursor: "pointer",
    position: "absolute",
    right: "10px",
    top: "10px",
    fontSize: "24px",
  };

  const handleHelp = () => {
    setIsModalOpen(true);
    setError("");
  };

  const handleClaim = () => {
    setIsModalOpen(true);
    setError("");
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setError("");
    setUserName("");
    setUserMobile("");
    setUserHostel("");
    setProofOfClaim("");
  };

  const handleSubmitHelp = async () => {
    setIsLoading(true);
    setError("");

    try {
      if (!userName || !userMobile || !userHostel) {
        setError("Please fill in all required fields");
        return;
      }

    const data = {
      helpername: userName,
      mobilenumber: userMobile,
      hostelname: userHostel,
      itemdetails: `${item.itemname} - ${item.itemdescription}`,
    };

    await axios.post(`${Base_URL}/helper`, data);
    alert(
        "Thank you for contributing to the growth of our community. Your help request has been submitted successfully."
      );
      closeModal();
    } catch (error) {
      console.error("Error submitting help:", error);
      setError(error.response?.data?.message || "Error submitting help");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitClaim = async () => {
    setIsLoading(true);
    setError("");

    try {
      if (!userName || !userMobile || !userHostel || !proofOfClaim) {
        setError("Please fill in all required fields");
        return;
      }

      const data = {
        claimantname: userName,
        mobilenumber: userMobile,
        hostelname: userHostel,
        proofofclaim: proofOfClaim,
        itemdetails: `${item.itemname} - ${item.itemdescription}`,
      };

      await axios.post(`${Base_URL}/claimant`, data);
      alert(
        'The item has been successfully claimed. Please ensure that you have not claimed someone else\'s item. If you have mistakenly done so, kindly resubmit it using the "found" option.'
      );
    closeModal();
    } catch (error) {
      console.error("Error submitting claim:", error);
      setError(error.response?.data?.message || "Error submitting claim");
    } finally {
      setIsLoading(false);
    }
  };

  if (item.concerntype !== "lost") {
    return null;
  }

  return (
    <div style={boxStyle}>
      <div>
        <h2>Name: {item.itemname}</h2>
        <p>Description: {item.itemdescription}</p>
        <p>
          This item has been <b>{item.concerntype}</b>
        </p>
        {item.images && item.images.length > 0 && (
          <div>
            <p>Images:</p>
            {item.images.map((image, index) => (
              <img key={index} src={image} alt="png" style={imageStyle} />
            ))}
          </div>
        )}
      </div>
      <button
        onClick={item.concerntype === "lost" ? handleHelp : handleClaim}
        style={btnStyle}
      >
        {item.concerntype === "lost" ? "Help" : "Claim"}
      </button>

      {isModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <span
              className="close"
              style={closeButtonStyle}
              onClick={closeModal}
            >
              &times;
            </span>
            <h3>Enter Your Information</h3>
            {error && <div className="error-message">{error}</div>}
            <input
              type="text"
              placeholder="Name"
              style={inputStyle}
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Mobile Number"
              style={inputStyle}
              value={userMobile}
              onChange={(e) => setUserMobile(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Hostel Name"
              style={inputStyle}
              value={userHostel}
              onChange={(e) => setUserHostel(e.target.value)}
              required
            />
            {item.concerntype === "found" && (
              <input
                type="text"
                placeholder="Proof of Claim"
                style={inputStyle}
                value={proofOfClaim}
                onChange={(e) => setProofOfClaim(e.target.value)}
                required
              />
            )}

            {isLoading ? (
              <Spinner />
            ) : (
              <button
                onClick={item.concerntype === "lost" ? handleSubmitHelp : handleSubmitClaim}
                style={btnStyleSubmit}
                disabled={isLoading}
              >
                {item.concerntype === "lost" ? "Submit Help" : "Submit Claim"}
            </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LostItems;
