import React from "react";
import {  useSelector } from "react-redux";

const Home = () => {
      const username = useSelector((state) => state.user.value.username);
  return (
    <div>
    This is Home Page {username}
    </div>
  )
};

export default Home;
