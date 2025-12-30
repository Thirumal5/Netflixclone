import React, { useState } from 'react';
import background from '../../assets/Netflix/background_banner.jpg';
import logo from '../../assets/Netflix/logo.png';
import spinnerlogo from '../../assets/Netflix/netflix_spinner.gif';
import { login, signup } from '../../Firebase';

export default function Login() {
  const [name, Setname] = useState("");
  const [email, Setemail] = useState("");
  const [password, Setpassword] = useState("");
  const [Sign, SetSign] = useState("Sign Up");
  const [loading, Setloading] = useState(false);
  const [ShowInput, SetshowInput] = useState(true);

  function handleSign() {
    SetSign("Sign In");
    SetshowInput(false);
  }

  function handleSignUp() {
    SetSign("Sign Up");
    SetshowInput(true);
  }

  const user_auth = async (e) => {
    e.preventDefault();
    Setloading(true);
    try {
      if (Sign === "Sign In") {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
    } catch (err) {
      console.log(err);
    } finally {
      Setloading(false);
    }
  };

  return (
    <>
      {loading ? (
        <div className="w-full h-screen flex items-center justify-center bg-black">
          <img src={spinnerlogo} alt="Loading..." className="w-20 animate-spin" />
        </div>
      ) : (
        <div className="relative w-full h-screen">
          <img
            src={background}
            alt="background"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <img
            src={logo}
            alt="Netflix Logo"
            className="absolute z-10 top-8 left-19 w-32 h-10"
          />

          <div className="bg-gradient-to-b from-[#141414]/90 to-[#1f1f1f]/90 w-[400px] max-w-[90%] h-[500px] absolute top-15 right-70 p-8 rounded-lg shadow-lg text-white flex flex-col items-center">
            <h1 className="text-3xl font-bold mb-6">{Sign}</h1>

            <form className="w-full flex flex-col items-center">
              {ShowInput && (
                <input
                  value={name}
                  onChange={(e) => Setname(e.target.value)}
                  type="text"
                  placeholder="Your Name"
                  className="bg-gray-700/70 placeholder-gray-300 text-white rounded px-4 py-2 w-full mb-4 focus:outline-none"
                />
              )}

              <input
                type="email"
                value={email}
                onChange={(e) => Setemail(e.target.value)}
                placeholder="Email"
                className="bg-gray-700/70 placeholder-gray-300 text-white rounded px-4 py-2 w-full mb-4 focus:outline-none"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => Setpassword(e.target.value)}
                placeholder="Password"
                className="bg-gray-700/70 placeholder-gray-300 text-white rounded px-4 py-2 w-full mb-6 focus:outline-none"
              />

              <button
                className="bg-red-600 hover:bg-red-700 transition-colors duration-200 rounded w-full py-2 font-bold mb-4"
                onClick={user_auth}
                type="submit"
              >
                {Sign}
              </button>

              <div className="flex justify-between items-center text-sm text-gray-300 w-full mb-6">
                <label className="flex items-center gap-2">
                  <input type="checkbox" /> Remember Me
                </label>
                <p className="hover:underline cursor-pointer">Need Help?</p>
              </div>

              <div className="text-gray-300 text-sm w-full flex flex-col items-center gap-2">
                {!ShowInput ? (
                  <p>
                    New to Netflix?
                    <span
                      className="text-white font-bold hover:underline cursor-pointer ml-2"
                      onClick={handleSignUp}
                    >
                      Sign Up Now
                    </span>
                  </p>
                ) : (
                  <p>
                    Already have an account?
                    <span
                      className="text-white font-bold hover:underline cursor-pointer ml-2"
                      onClick={handleSign}
                    >
                      Sign In Now
                    </span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
