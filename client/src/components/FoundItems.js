import React, { useState } from "react";
import axios from "axios";
import config from "./config";
import Spinner from "./Spinner";

const Base_URL = config.baseURL;

const FoundItems = (props) => {
  const { item } = props;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [userName, setUserName] = useState("");
  const [userMobile, setUserMobile] = useState("");
  const [userHostel, setUserHostel] = useState("");
  const [proofOfClaim, setProofOfClaim] = useState("");

  if (!item || item.concerntype !== "found") {
    return null;
  }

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
    backgroundColor: "#0074D9",
    color: "white",
    padding: "10px 20px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
  };

  const btnStyleSubmit = {
    backgroundColor: "green",
    color: "white",
    padding: "8px 15px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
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
      <button onClick={handleClaim} style={btnStyle}>
        Claim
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
              <input
                type="text"
                placeholder="Proof of Claim"
                style={inputStyle}
                value={proofOfClaim}
                onChange={(e) => setProofOfClaim(e.target.value)}
              required
              />
            {isLoading ? (
              <Spinner />
            ) : (
            <button
                onClick={handleSubmitClaim}
              style={btnStyleSubmit}
                disabled={isLoading}
            >
              Submit Claim
            </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FoundItems;
