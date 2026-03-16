import React, { useState, useContext } from "react";
import { Tooltip, Grow } from "@mui/material";
import GeneralContext from "./GeneralContext";
import axios from "axios";
import {
  BarChartOutlined,
  DeleteOutline,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist } from "../data/data";

const WatchList = () => {
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search eg: infy, bse, nifty"
          className="search"
        />
        <span className="counts">{watchlist.length}</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => (
          <WatchlistItem stock={stock} key={index} />
        ))}
      </ul>
    </div>
  );
};

export default WatchList;




const WatchlistItem = ({ stock }) => {
  const [showActions, setShowActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>

        <div className="item-info">
          <span className="percent">{stock.percent}</span>

          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}

          <span className="price">{stock.price.toFixed(2)}</span>
        </div>
      </div>

      {showActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const { openBuyWindow, openSellWindow } = useContext(GeneralContext);
  // delete
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3002/holdings/${uid}`);
      alert("Holding deleted");
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <span className="actions">
      <Tooltip title="Buy (B)" arrow slots={{ transition: Grow }}>
        <button
          className="buy"
          onClick={() => openBuyWindow(uid)}
        >
          Buy
        </button>
      </Tooltip>

      <Tooltip title="Sell (S)" arrow slots={{ transition: Grow }}>
        <button className="sell"
          onClick={() => openSellWindow(uid)} >Sell</button>
      </Tooltip>

      <Tooltip title="Analytics" arrow slots={{ transition: Grow }}>
        <button className="action">
          <BarChartOutlined />
        </button>
      </Tooltip>

      <Tooltip title="Delete" arrow slots={{ transition: Grow }}>
        <button className="action" onClick={handleDelete}>
          <DeleteOutline />
        </button>
      </Tooltip>

      <Tooltip title="More" arrow slots={{ transition: Grow }}>
        <button className="action">
          <MoreHoriz />
        </button>
      </Tooltip>
    </span>
  );
};