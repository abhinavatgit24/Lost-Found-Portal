import React, { useState, useEffect } from "react";
import axios from "axios";
import DisplayCardClaimer from "./DisplayCardClaimer";
import Navbar from "./Navbar";
import config from "./config";
import Spinner from "./Spinner";

const Base_URL = config.baseURL;

const ClaimantList = () => {
  const [claimants, setClaimants] = useState([]);
  const [filteredClaimants, setFilteredClaimants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchClaimants();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredClaimants(claimants);
    } else {
      const filtered = claimants.filter(claimant =>
        claimant.itemdetails.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredClaimants(filtered);
    }
  }, [searchTerm, claimants]);

  const fetchClaimants = async () => {
    try {
      const res = await axios.get(`${Base_URL}/claimant`);
      setClaimants(res.data.gotClaimant);
      setFilteredClaimants(res.data.gotClaimant);
    } catch (error) {
      console.error("Error fetching claimants:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const searchStyle = {
    padding: "10px",
    margin: "20px",
    width: "300px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  };

  return (
    <>
      <Navbar />
      <div>
        <h1>Claimants List:</h1>
        <input
          type="text"
          placeholder="Search by item name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={searchStyle}
        />
        {isLoading ? (
          <Spinner />
        ) : filteredClaimants.length === 0 ? (
          <p>No claimants found</p>
        ) : (
          filteredClaimants.map((claimant, index) => (
            <DisplayCardClaimer
              key={claimant._id}
              claimant={claimant}
              number={index + 1}
            />
          ))
        )}
      </div>
    </>
  );
};

export default ClaimantList;
