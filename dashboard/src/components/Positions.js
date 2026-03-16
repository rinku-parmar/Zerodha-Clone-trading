import React,{useState,useEffect} from "react";
// import { postions } from "../data/data";

import axios from "axios";


const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3002/positions")
      .then((res) => {
        console.log(res.data);
        setAllPositions(res.data);
      });
  }, []);
  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="order-table">
        <table>

          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty</th>
              <th>Avg</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>
          </thead>

          <tbody>
            {allPositions.map((stock, index) => {

              const investment = stock.avg * stock.qty;
              const currValue = stock.price * stock.qty;
              const pnl = currValue - investment;

              const profClass = pnl >= 0 ? "profit" : "loss";

              return (
                <tr key={index}>
                  <td>{stock.product}</td>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>

                  <td className={profClass}>
                    {pnl.toFixed(2)}
                  </td>

                  <td className={profClass}>
                    {stock.day}
                  </td>
                </tr>
              );
            })}
          </tbody>

        </table>
      </div>
    </>
  );
};

export default Positions;