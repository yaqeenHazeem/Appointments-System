import { useState } from "react";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);
  const handleSubmit = (e) => { e.preventDefault(); if(service && date && time) setSubmitted(true); };

  const progressPercent = (step / 3) * 100;

  // Function to get icon based on service
  const getServiceIcon = (serviceName) => {
    switch(serviceName) {
      case "Consultation": return "bi-person-lines-fill text-primary";
      case "Therapy Session": return "bi-heart-pulse-fill text-success";
      case "Follow-up": return "bi-arrow-repeat text-warning";
      default: return "bi-briefcase-fill text-primary";
    }
  }

  return (
    <div className={darkMode ? "bg-dark text-light vh-100 d-flex justify-content-center align-items-center p-2" : "bg-light vh-100 d-flex justify-content-center align-items-center p-2"}>
      <div className={darkMode ? "card shadow-lg p-4 rounded-4 animate-card dark-card responsive-card" : "card shadow-lg p-4 rounded-4 animate-card responsive-card"}>
        
        {/* Dark Mode Toggle */}
        <div className="d-flex justify-content-end mb-2">
          <button className="btn btn-sm btn-outline-secondary btn-hover" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {!submitted ? (
          <>
            {/* Progress Bar */}
            <div className="progress mb-4" style={{ height: "8px" }}>
              <div className="progress-bar bg-primary progress-animated" role="progressbar" style={{ width: `${progressPercent}%`, transition: "width 0.5s ease-in-out" }}></div>
            </div>

            {/* Header */}
            <div className="text-center mb-4 animate-fade">
              <i className={step === 1 ? getServiceIcon(service) : step === 2 ? "bi-calendar-date-fill text-success" : "bi-clock-fill text-warning"} style={{ fontSize: "40px" }}></i>
              <h3 className="mt-2">Book an Appointment</h3>
              <p className="text-muted">Step {step} of 3</p>
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="mb-3 animate-fade">
                  <label className="form-label">Select Service</label>
                  <select className="form-select hover-input" value={service} onChange={(e) => setService(e.target.value)}>
                    <option value="">Choose a service</option>
                    <option>Consultation</option>
                    <option>Therapy Session</option>
                    <option>Follow-up</option>
                  </select>
                  <button type="button" className="btn btn-primary w-100 mt-3 btn-hover" disabled={!service} onClick={nextStep}>Next</button>
                </div>
              )}

              {step === 2 && (
                <div className="mb-3 animate-fade">
                  <label className="form-label">Select Date</label>
                  <input type="date" className="form-control hover-input" value={date} onChange={(e) => setDate(e.target.value)} />
                  <div className="d-flex justify-content-between mt-3 flex-wrap gap-2">
                    <button type="button" className="btn btn-secondary btn-hover flex-grow-1" onClick={prevStep}>Back</button>
                    <button type="button" className="btn btn-primary btn-hover flex-grow-1" disabled={!date} onClick={nextStep}>Next</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="mb-3 animate-fade">
                  <label className="form-label">Select Time</label>
                  <input type="time" className="form-control hover-input" value={time} onChange={(e) => setTime(e.target.value)} />
                  <div className="d-flex justify-content-between mt-3 flex-wrap gap-2">
                    <button type="button" className="btn btn-secondary btn-hover flex-grow-1" onClick={prevStep}>Back</button>
                    <button type="submit" className="btn btn-success btn-hover flex-grow-1" disabled={!time}>Confirm Booking</button>
                  </div>
                </div>
              )}
            </form>
          </>
        ) : (
          <div className="text-center animate-fade">
            <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "50px" }}></i>
            <h4 className="mt-3">Booking Confirmed</h4>
            <div className="mt-3 text-start">
              <p><strong>Service:</strong> {service}</p>
              <p><strong>Date:</strong> {date}</p>
              <p><strong>Time:</strong> {time}</p>
            </div>
            <button className="btn btn-outline-secondary w-100 mt-3 btn-hover" onClick={() => { setStep(1); setService(""); setDate(""); setTime(""); setSubmitted(false); }}>Book Another Appointment</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
