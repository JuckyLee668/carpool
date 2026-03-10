import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FindRide from "./pages/FindRide";
import OfferRide from "./pages/OfferRide";
import Profile from "./pages/Profile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/find" element={<FindRide />} />
          <Route path="/offer" element={<OfferRide />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
  </QueryClientProvider>
);

export default App;