import { useEffect, useState } from "react";
import Layout from "../layouts/Layout";
import { getWallet, addMoney } from "../services/walletService";

function Wallet() {
  const [wallet, setWallet] = useState(0);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWallet();
  }, []);

  const loadWallet = async () => {
    try {
      const data = await getWallet();
      setWallet(data.wallet.balance);
    } catch (error) {
      console.log(error);
      alert("Unable to load wallet");
    } finally {
      setLoading(false);
    }
  };

  const handleAddMoney = async () => {
    if (!amount || Number(amount) <= 0) {
      alert("Enter a valid amount");
      return;
    }

    try {
      const data = await addMoney(Number(amount));

      alert(data.message);

      if (data.balance !== undefined) {
        setWallet(data.balance);
      } else {
        loadWallet();
      }

      setAmount("");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to add money"
      );
    }
  };

  return (
    <Layout>

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-8">

            <div className="card border-0 shadow rounded-4">

              <div className="card-body p-5">

                <h2 className="fw-bold text-success mb-2">
                  Wallet Payment
                </h2>

                <p className="text-muted mb-4">
                  Add money to your wallet and use your wallet balance
                  to pay securely while booking tickets.
                </p>

                <div className="bg-light rounded-4 p-4 text-center mb-5">

                  <h6 className="text-secondary">
                    Current Wallet Balance
                  </h6>

                  {loading ? (
                    <div className="spinner-border text-success mt-3"></div>
                  ) : (
                    <h1 className="display-4 fw-bold text-success mt-3">
                      ₹ {wallet}
                    </h1>
                  )}

                </div>

                <h5 className="mb-3">
                  Add Money
                </h5>

                <div className="row">

                  <div className="col-md-9 mb-3">

                    <input
                      type="number"
                      className="form-control form-control-lg"
                      placeholder="Enter amount"
                      value={amount}
                      onChange={(e) =>
                        setAmount(e.target.value)
                      }
                    />

                  </div>

                  <div className="col-md-3 mb-3">

                    <button
                      className="btn btn-success btn-lg w-100"
                      onClick={handleAddMoney}
                    >
                      Add Money
                    </button>

                  </div>

                </div>

                <hr className="my-5" />

                <h5 className="mb-3">
                  Payment Process
                </h5>

                <div className="row text-center">

                  <div className="col-md-3 mb-3">

                    <div className="border rounded-3 p-3 h-100">

                      <i className="bi bi-wallet2 fs-1 text-success"></i>

                      <h6 className="mt-3">
                        Add Money
                      </h6>

                    </div>

                  </div>

                  <div className="col-md-3 mb-3">

                    <div className="border rounded-3 p-3 h-100">

                      <i className="bi bi-calendar-event fs-1 text-primary"></i>

                      <h6 className="mt-3">
                        Select Event
                      </h6>

                    </div>

                  </div>

                  <div className="col-md-3 mb-3">

                    <div className="border rounded-3 p-3 h-100">

                      <i className="bi bi-ticket-perforated fs-1 text-warning"></i>

                      <h6 className="mt-3">
                        Book Ticket
                      </h6>

                    </div>

                  </div>

                  <div className="col-md-3 mb-3">

                    <div className="border rounded-3 p-3 h-100">

                      <i className="bi bi-check-circle fs-1 text-success"></i>

                      <h6 className="mt-3">
                        Payment Success
                      </h6>

                    </div>

                  </div>

                </div>

                <div className="alert alert-success mt-5">

                  <strong>Wallet Payment System</strong>

                  <ul className="mt-3 mb-0">

                    <li>Add money securely to your wallet.</li>

                    <li>Ticket amount is deducted automatically.</li>

                    <li>Cancelled tickets are refunded instantly.</li>

                    <li>No external payment gateway is required.</li>

                  </ul>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </Layout>
  );
}

export default Wallet;