import "../App.css";
import { Link } from "react-router";

const Landing = () => {
  return (
    <div className="landingPageContainer">
      <nav>
        <div className="navHeader">
          <h2>Zoom Video Call</h2>
        </div>
        <div className="navList">
          <p>Join as Guest</p>
          <p>Register</p>
          <div role="button">
            <p>Login</p>
          </div>
        </div>
      </nav>

      <div className="landingMainContainer">
        <div>
          <h3>
            <span style={{ color: "#FF9839" }}>Connect</span> With Love One's
          </h3>
          <p>Cover Distance with Zoom Calls</p>
          <div role="button">
            <Link to={"/home "}>Get Started</Link>
          </div>
        </div>
        <div>
          <img src="/mobile.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Landing;
