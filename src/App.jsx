import './App.css'
import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import ErrorPage from "./pages/ErrorPage";
import Service from "./pages/Service";
import Solution from "./pages/Solution";
import Review from './pages/Review';
import Footer from './pages/Footer';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <ErrorPage />
  },
  {
    path: "/about",
    element: <About />
  },
  {
    path: "/service",
    element: <Service />
  },
  {
    path: "/solution",
    element: <Solution />
  },
  {
    path: "/review",
    element: <Review />
  },
  {
    path: "/contact",
    element: <Footer />
  }
]);

export default router;