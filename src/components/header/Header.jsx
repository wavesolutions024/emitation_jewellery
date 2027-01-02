import React, { useEffect, useState } from "react";
import { IoCartOutline, IoClose, IoSearchOutline } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import "./Header.scss";
import logo from "../../assets/Logo.png";

const Header = ({ cartCount, onCartOpen }) => {
  const searchSuggestions = [
    "earrings",
    "tops",
    "bangles",
    "necklaces",
    "kada",
    "jewellery sets",
  ];

  const [searchText, setSearchText] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginStep, setLoginStep] = useState("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [loginNotice, setLoginNotice] = useState("");

  useEffect(() => {
    if (searchText.trim()) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 2200);

    return () => clearInterval(interval);
  }, [searchText]);

  useEffect(() => {
    if (activeIndex === searchSuggestions.length) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setActiveIndex(0);
      }, 650);

      return () => clearTimeout(timeout);
    }

    if (!isTransitioning) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }
  }, [activeIndex, isTransitioning]);

  useEffect(() => {
    if (!isLoginOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsLoginOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLoginOpen]);

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchText.trim()) {
      console.log("Searching:", searchText);
    }
  };

  const handlePhoneSubmit = (event) => {
    event.preventDefault();
    setLoginNotice("");
    setLoginStep("otp");
  };

  const handleOtpSubmit = (event) => {
    event.preventDefault();
    setLoginNotice("OTP will be send to your phone number.");
  };

  const handleGoogleLogin = () => {
    setLoginNotice("Google sign-in will be connected to the backend.");
  };

  const openLogin = () => {
    setLoginStep("phone");
    setOtp("");
    setLoginNotice("");
    setIsLoginOpen(true);
  };

  const closeLogin = () => {
    setIsLoginOpen(false);
    setLoginStep("phone");
    setOtp("");
    setLoginNotice("");
  };

  return (
    <>
      <div className="parent header_parent">
        <div className="cont header_cont">
          {/* <img className="header_logo" src={logo} alt="Emitation Jewellery" /> */}
          <h3>Emitation Jewellery</h3>
          <form className="header_searchbar" onSubmit={handleSearch}>
            <div className="search_input_wrap">
              <input
                id="site-search"
                type="search"
                // placeholder="Search jewellery..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />

              {!searchText && (
                <div className="search_suggestions" aria-hidden="true">
                  <div
                    className="search_suggestions_track"
                    style={{
                      transform: `translateY(-${activeIndex * 100}%)`,
                      transition: isTransitioning
                        ? "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)"
                        : "none",
                    }}
                  >
                    {[...searchSuggestions, searchSuggestions[0]].map(
                      (item, index) => (
                        <span key={index}>Search "{item}"</span>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>

            <button type="submit" aria-label="Search">
              <IoSearchOutline />
            </button>
          </form>

          <div className="header_login_cart">
            <button
              className="header_login_trigger"
              type="button"
              onClick={openLogin}
            >
              Login
            </button>
            <button
              className="header_cart"
              type="button"
              aria-label={`My Cart, ${cartCount} items`}
              disabled={cartCount === 0}
              onClick={onCartOpen}
            >
              <IoCartOutline aria-hidden="true" />
              <span>My Cart</span>
              {cartCount > 0 && (
                <span className="header_cart_count">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {isLoginOpen && (
        <div className="login_modal_layer">
          <button
            className="login_modal_backdrop"
            type="button"
            aria-label="Close login"
            onClick={closeLogin}
          />
          <section
            className="login_modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login_title"
          >
            <button
              className="login_modal_close"
              type="button"
              aria-label="Close login"
              onClick={closeLogin}
            >
              <IoClose aria-hidden="true" />
            </button>

            <p className="login_modal_eyebrow">Welcome</p>
            <h2 id="login_title">
              {loginStep === "phone"
                ? "Login with your phone"
                : "Verify your phone"}
            </h2>
            <p className="login_modal_description">
              {loginStep === "phone"
                ? "Enter your phone number to continue."
                : `Enter the 6-digit OTP for +91 ${phoneNumber}.`}
            </p>

            {loginStep === "phone" ? (
              <form className="login_modal_form" onSubmit={handlePhoneSubmit}>
                <label htmlFor="login_phone">Phone number</label>
                <div className="login_phone_input">
                  <span aria-hidden="true">+91</span>
                  <input
                    id="login_phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={phoneNumber}
                    onChange={(event) =>
                      setPhoneNumber(event.target.value.replace(/\D/g, ""))
                    }
                    required
                  />
                </div>
                <p className="login_modal_note">
                  OTP delivery will be connected to the backend.
                </p>
                <button className="login_modal_submit" type="submit">
                  Continue
                </button>
                <div className="login_modal_divider" aria-hidden="true">
                  <span>Or</span>
                </div>
                <button
                  className="login_google_submit"
                  type="button"
                  onClick={handleGoogleLogin}
                >
                  <FcGoogle aria-hidden="true" />
                  Continue with Google
                </button>
                {loginNotice && (
                  <p className="login_modal_note" role="status">
                    {loginNotice}
                  </p>
                )}
              </form>
            ) : (
              <form className="login_modal_form" onSubmit={handleOtpSubmit}>
                <label htmlFor="login_otp">One-time password</label>
                <input
                  id="login_otp"
                  className="login_otp_input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(event) =>
                    setOtp(event.target.value.replace(/\D/g, ""))
                  }
                  required
                />
                <button className="login_modal_submit" type="submit">
                  Verify OTP
                </button>
                {loginNotice && (
                  <p className="login_modal_note" role="status">
                    {loginNotice}
                  </p>
                )}
                <button
                  className="login_change_phone"
                  type="button"
                  onClick={() => {
                    setLoginStep("phone");
                    setLoginNotice("");
                  }}
                >
                  Change phone number
                </button>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  );
};

export default Header;
