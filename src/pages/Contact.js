import React, { useState, useEffect } from "react";
import Title from "../components/Title";
import SubTitle from "../components/SubTiltle";
import { FiMapPin, FiPhoneCall } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import PageSection from "../components/PageBanner";
import contact from "../assets/banner/contact-us.webp";
import axios from "axios";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    domain: "TechVisit",
  });

  const [otpRequested, setOtpRequested] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [status, setStatus] = useState({ success: false, error: null });

  // ----------------------------
  // OTPless SDK Initialization
  // ----------------------------
  useEffect(() => {
    const script = document.getElementById("otpless-sdk");

    if (script) {
      const callback = (userinfo) => {
        // console.log("OTPless Callback:", userinfo);
      };

      if (window.OTPless) {
        window.OTPlessSignin = new window.OTPless(callback);
      }
    }
  }, []);

  // ----------------------------
  // Request OTP
  // ----------------------------
  const requestOTP = () => {
    if (!formData.phone || formData.phone.length !== 10) {
      alert("Enter valid 10-digit phone number");
      return;
    }

    setOtpRequested(true);

    window.OTPlessSignin?.initiate({
      channel: "PHONE",
      phone: formData.phone,
      countryCode: "+91",
    });
  };

  // ----------------------------
  // Verify OTP
  // ----------------------------
  const verifyOTP = () => {
    window.OTPlessSignin
      ?.verify({
        channel: "PHONE",
        phone: formData.phone,
        otp: otpValue,
        countryCode: "+91",
      })
      .then((res) => {
        if (res.success) {
          setOtpVerified(true);
        } else {
          alert("Incorrect OTP");
        }
      })
      .catch(() => alert("OTP verification failed"));
  };

  // ----------------------------
  // Handle Form Change
  // ----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ----------------------------
  // Submit Form
  // ----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otpVerified) {
      alert("Please verify OTP before submitting.");
      return;
    }

    const now = new Date();
    const ist = now.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    try {
      const response = await axios.post("https://api.ecrop.co/api/contact/send", {
        ...formData,
        timestamp: ist,
      });

      if (response.status === 200) {
        setStatus({ success: true, error: null });

        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          domain: "TechVisit",
        });

        setOtpValue("");
        setOtpVerified(false);
        setOtpRequested(false);
      }
    } catch (error) {
      setStatus({
        success: false,
        error: "Something went wrong, please try again.",
      });
    }
  };

  return (
    <>
      <PageSection
        title="Contact"
        backgroundImage={contact}
        paths={[{ label: "Contact", link: "" }]}
      />

      <section className="w-full bg-gray-100 py-12 md:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 overflow-hidden">

          {/* LEFT SIDE — SAME */}
          <div className="p-8 px-10 flex flex-col justify-center  gap-3">
            <Title
              text="contact details"
              align="left"
              color="text-[#57b3ff]"
              accentColor="bg-[#57b3ff]"
              tag="h2"
            />

            <SubTitle
              text="Contact Us"
              color="text-[#174f85]"
              align="start"
              casing="Camelcase"
            />

            <p className="text-xl mt-6">
              Give us a call or drop by anytime, we endeavour to answer all
              enquiries within 24 hours on business days.
            </p>

            {/* Address / Email / Phone — SAME */}
            <div className="space-y-4 text-lg">
              <div className="py-2 my-2 p-2 flex items-start gap-4">
                <FiMapPin size={52} className="mt-1 text-blue-600" />
                <div>
                  <p className="font-bold">Our Address:</p>
                  <p>
                   Unit No 22, Building No. 2(A3), Sector 1, Millennium Business Park, Mahape, Navi Mumbai, 400710.
                  </p>
                </div>
              </div>

              <div className="py-2 my-2 p-2 flex items-start gap-4">
                <HiOutlineMail size={24} className="mt-1 text-blue-600" />
                <div>
                  <p className="font-bold">Our Email:</p>
                  <p>info@techvisit.co.in</p>
                </div>
              </div>

              <div className="py-2 my-2 p-2 flex items-start gap-4">
                <FiPhoneCall size={24} className="mt-1 text-blue-600" />
                <div>
                  <p className="font-bold">Our Call:</p>
                  <p>022 3573 0600  &nbsp;/ +91  8655452001</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — SAME UI + OTP + SUBMIT */}
        <form
  onSubmit={handleSubmit}
  className="p-8 space-y-6 bg-white text-gray-800 rounded-2xl shadow-xl max-w-lg mx-auto border border-gray-200"
>
            <h3 className="font-bold text-4xl py-5">Ready to Get Started?</h3>
            <p className="pb-4 text-lg">
              Your email address will not be published. Required fields are marked *
            </p>

            {status.error && <div className="bg-red-500 p-3 rounded">{status.error}</div>}
            {status.success && (
              <div className="bg-green-500 p-3 rounded">Message Sent Successfully!</div>
            )}

            {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Your Name*"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[#143149]"
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Your Email*"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[#143149]"
            />

            {/* PHONE + OTP */}
            <div className="flex gap-3">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number*"
                maxLength="10"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[#143149]"
              />

              <button
                type="button"
                onClick={requestOTP}
                className="bg-white text-[#143149] px-4 py-2 rounded-md"
              >
                Request OTP
              </button>
            </div>

            {otpRequested && (
              <div className="flex gap-3">
                <input
                  type="number"
                  value={otpValue}
                  onChange={(e) => setOtpValue(e.target.value)}
                  placeholder="Enter OTP"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[#143149]"
                />

                <button
                  type="button"
                  onClick={verifyOTP}
                  className="bg-white text-[#143149] px-4 py-2 rounded-md"
                >
                  Verify
                </button>
              </div>
            )}

            {/* Message */}
            <textarea
              name="message"
              rows="4"
              placeholder="Message..."
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-[#143149]"
            ></textarea>

            {/* Submit */}
            <button
              type="submit"
              disabled={!otpVerified}
              className={`w-full py-2 px-4 rounded-lg transition ${
                otpVerified
                  ? "bg-white text-[#143149] hover:bg-blue-900 hover:text-white"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              Submit
            </button>
          </form>
        </div>

        {/* Google Map */}
        <div className="p-2 my-20 container mx-auto">
        
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4967.6669597669015!2d73.0148500118835!3d19.110757382026307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c1e69b91222d%3A0x321507f41c65ab14!2stech%20visit(mbp)!5e1!3m2!1sen!2sin!4v1774336901872!5m2!1sen!2sin" className="w-full h-[600px] border-0 rounded-md"
            allowFullScreen
            loading="lazy"
            title="Our Office Location"  allowfullscreen=""  referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </section>
    </>
  );
}
