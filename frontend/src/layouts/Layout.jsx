import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Layout({ children }) {
  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "80vh",
          background: "#f8f9fa",
        }}
      >
        {children}
      </main>

      <Footer />
    </>
  );
}

export default Layout;