
import './App.css';
import User from './getuser/User';
import Adduser from './adduser/Adduser';
import UpdateUser from './updateuser/UpdateUser';
import { createBrowserRouter,RouterProvider } from 'react-router-dom';

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <User />
    },
    {
      path: "/add",
      element: <Adduser />
    },
    {
      path: "/update/:id",
      element: <UpdateUser />
    },
  ]);
  return (
    <div className="App">
      <RouterProvider router={router}></RouterProvider>
    </div>
  );
}

export default App;
