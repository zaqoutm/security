import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { jwtDecode, type JwtPayload } from "jwt-decode";
import { useState } from "react";
import { BiLogOutCircle } from "react-icons/bi";
import { IoPersonCircleOutline } from "react-icons/io5";

interface GoogleUser extends JwtPayload {
  email: string;
  picture: string;
  given_name: string;
  family_name: string;
}

function Nav() {
  const [user, setUser] = useState<GoogleUser>();

  function decode(token: string) {
    const decode: GoogleUser = jwtDecode(token);
    setUser(decode);
  }

  function handleLogout() {
    console.log("logout ...");
    setUser(undefined);
    // googleLogout();
  }

  return (
    <div className="nav">
      <div className="nav-left-items">
        <a href="/">Home</a>
        <a href="about">About</a>
      </div>

      <div className="login">
        {user ? (
          <div className="logged-in">
            <button onClick={() => handleLogout()}>
              <BiLogOutCircle color="red" />
            </button>
            <span>{user?.given_name}</span>
            <img src={user?.picture} width={21} />
          </div>
        ) : (
          <div className="logged-out">
            <GoogleLogin
              onSuccess={(resp: CredentialResponse) => {
                if (resp.credential) {
                  decode(resp.credential);
                }
              }}
              onError={() => {
                console.log("Login Failed");
              }}
            />
            <IoPersonCircleOutline size={32} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Nav;
