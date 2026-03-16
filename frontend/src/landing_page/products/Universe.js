import React from 'react';

function Universe() {
    return ( 
         <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p className="mt-3">Extend your trading and investment experience even further with our partner platforms</p>
        
        <div className="col-4 p-3 mt-5">
          <img src="media/image/smallcaselogo.png" />
          <p className="text-muted mt-2" style={{ fontSize: "0.7em" }}>
            Thematic investment platform
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/image/streakLogo.png" style={{ width: "40%" }} />
          <p className="text-muted mt-2" style={{ fontSize: "0.7em" }}>
            Algo & strategy platform
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/image/sensibullLogo.svg" style={{ width: "60%" }} />
          <p className="text-muted mt-3" style={{ fontSize: "0.7em" }}>
            Options trading platform
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/image/zerodhaFundhouse.png" style={{ width: "40%" }} />
          <p className="text-muted mt-3" style={{ fontSize: "0.7em" }}>
            Asset management
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/image/goldenpiLogo.png" style={{ width: "40%" }} />
          <p className="text-muted mt-3" style={{ fontSize: "0.7em" }}>
            Fundamental research platform
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/image/dittoLogo.png" style={{ width: "40%" }} />
          <p className="text-muted mt-3" style={{ fontSize: "0.7em" }}>
            Insurance
          </p>
        </div>
        <button className="p-2 btn btn-primary fs-5 mb-5" style={{ width: "15%", margin: "0 auto" }}>
          Sign up now
        </button>
      </div>
    </div>
     );
}

export default Universe;