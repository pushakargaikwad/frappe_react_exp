import "./App.css";
import { FrappeProvider, useFrappeGetDocList } from "frappe-react-sdk";

import { Outlet } from "react-router";
function App() {
  return (
    <div className="App">
      <FrappeProvider
        socketPort={import.meta.env.VITE_SOCKET_PORT}
        siteName={import.meta.env.VITE_SITE_NAME}
      >
        <Outlet />
        <div>
          <div>
            <TestComponent />
          </div>
        </div>
      </FrappeProvider>
    </div>
  );
}

const TestComponent = () => {
  const { data } = useFrappeGetDocList("User");
  console.log(data);
  return <div>Hello</div>;
};

export default App;
