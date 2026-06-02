import { useState } from "react";

function Login() {
  const [isLogin, setIsLogin] = useState(true);

  return (
     <div>
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">

              <h2 className="text-center fw-bold mb-4">
                {isLogin ? "Welcome Back 👋" : "Create Account"}
              </h2>

              {!isLogin && (
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Full Name"
                  />
                </div>
              )}

              <div className="mb-3">
                <input
                  type="email"
                  className="form-control form-control-lg"
                  placeholder="Email Address"
                />
              </div>

              <div className="mb-4">
                <input
                  type="password"
                  className="form-control form-control-lg"
                  placeholder="Password"
                />
              </div>

              <button className="btn btn-warning w-100 btn-lg fw-bold">
                {isLogin ? "Login" : "Register"}
              </button>

              <hr />

              <button className="btn btn-outline-dark w-100 mb-2">
                Continue with Google
              </button>

              <button className="btn btn-outline-primary w-100">
                Continue with Facebook
              </button>

              <p className="text-center mt-4">
                {isLogin
                  ? "Don't have an account?"
                  : "Already have an account?"}

                <span
                  className="text-primary ms-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin ? "Register" : "Login"}
                </span>
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;