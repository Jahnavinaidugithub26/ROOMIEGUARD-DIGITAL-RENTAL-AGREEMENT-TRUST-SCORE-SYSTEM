import Sidebar from "./Sidebar";

function Layout({ children }) {
  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.main}>
        {children}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex"
  },
  main: {
    flex: 1,
    padding: "20px",
    background: "#f5f7fa",
    minHeight: "100vh"
  }
};

export default Layout;