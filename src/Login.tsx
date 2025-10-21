import { GoogleLogin } from "@react-oauth/google";

function Login() {
  return (
    <div>
      <h1>Login</h1>
      <div className="google-button-container">
        <GoogleLogin onSuccess={(s) => console.log(s)} />
      </div>
    </div>
  );
}

export default Login;
