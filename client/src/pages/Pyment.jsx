import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [method, setMethod] = useState("");
  const [bank, setBank] = useState("");

  if (!state) navigate("/cart");

  const handlePayment = async () => {
  await fetch("http://localhost:5000/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customer: state.userData,
      items: state.cart,
      totalAmount: state.total,
      paymentMethod:
        method === "UPI" ? "UPI" :
        method === "QR" ? "QR" :
        "NETBANKING",
      paymentStatus: "PAID",
    }),
  });

  navigate("/order-success");
};


  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 500, margin: "40px auto" }}>
        <h2>Payment</h2>
        <h3>Total: ₹{state?.total}</h3>

        <label><input type="radio" onChange={() => setMethod("UPI")} /> UPI</label><br />
        <label><input type="radio" onChange={() => setMethod("QR")} /> QR</label><br />
        <label><input type="radio" onChange={() => setMethod("NET")} /> Net Banking</label>

        {method === "UPI" && <p>UPI ID: battery@upi</p>}

        {method === "QR" && <img src="/assets/images/car.png" width="200" />}

        {method === "NET" && (
          <>
            <select onChange={(e) => setBank(e.target.value)}>
              <option>Select Bank</option>
              <option>SBI</option>
              <option>HDFC</option>
              <option>ICICI</option>
            </select>

            {bank && (
              <div>
                <p><b>Account:</b> Shree Geeta Battery</p>
                <p><b>Acc No:</b> 123456789</p>
                <p><b>IFSC:</b> {bank}000123</p>
              </div>
            )}
          </>
        )}

        <button onClick={handlePayment}>Pay Now</button>
      </div>
    </>
  );
};

export default Payment;
