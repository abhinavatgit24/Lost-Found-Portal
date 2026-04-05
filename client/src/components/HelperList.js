import React, { useState, useEffect } from "react";
import axios from "axios";
import DisplayCardHelper from "./DisplayCardHelper";
import Navbar from "./Navbar";
import config from "./config";
import Spinner from "./Spinner"; // Import the Spinner component

const Base_URL = config.baseURL;

const HelperList = () => {
  const [helpers, setHelpers] = useState([]);
  const [filteredHelpers, setFilteredHelpers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchHelpers();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredHelpers(helpers);
    } else {
      const filtered = helpers.filter(helper =>
        helper.itemdetails.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredHelpers(filtered);
    }
  }, [searchTerm, helpers]);

  const fetchHelpers = async () => {
    try {
      const res = await axios.get(`${Base_URL}/helper`);
      setHelpers(res.data.gotHelper);
      setFilteredHelpers(res.data.gotHelper);
    } catch (error) {
      console.error("Error fetching helpers:", error);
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
        <h1>Helpers List:</h1>
        <input
          type="text"
          placeholder="Search by item name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={searchStyle}
        />
        {isLoading ? (
          <Spinner />
        ) : filteredHelpers.length === 0 ? (
          <p>No helpers found</p>
        ) : (
          filteredHelpers.map((helper, index) => (
            <DisplayCardHelper
              key={helper._id}
              helper={helper}
              number={index + 1}
            />
          ))
        )}
      </div>
    </>
  );
};

export default HelperList;
