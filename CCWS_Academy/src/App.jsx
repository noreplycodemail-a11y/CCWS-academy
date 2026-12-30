
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import toast, { ToastBar, Toaster } from "react-hot-toast";
import { X } from "lucide-react";

import Navbar from "./components/layout/Navbar";
import AcademyEnquiryModal from "./components/common/AcademyEnquiryModal";
import {
  EnquiryModalProvider,
  useEnquiryModal,
} from "./context/EnquiryModalContext";
import Home from "./pages/Home";
import About from "./pages/About";
import CourseDetails from "./pages/offlineCourses/CourseDetails";
import MERNStackDevelopment from "./pages/offlineCourses/MERNStackDevelopment";
import WebDevelopment from "./pages/offlineCourses/WebDevelopment";
import ScrollToTop from "./components/common/ScrollToTop";
import CorporateTraining from "./pages/CorporateTraining";
import Career from "./pages/Career";
import Contact from "./pages/Contact";
import UIUXDesign from "./pages/offlineCourses/UIUXDesign";
import MobileAppDevelopment from "./pages/offlineCourses/MobileAppDevelopment";
import PythonProgramming from "./pages/offlineCourses/PythonProgramming";
import DataStructuresAlgorithms from "./pages/offlineCourses/DataStructuresAlgorithms";
import InternshipProgram from "./pages/offlineCourses/InternshipProgram";

const AppContent = () => {
  const { isEnquiryOpen, closeEnquiry } = useEnquiryModal();

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        containerStyle={{ top: 88 }}
        toastOptions={{
          duration: 4000,
          style: {
            background: "#FFFFFF",
            color: "#141414",
            borderRadius: "12px",
            border: "1px solid #E5D8C9",
            boxShadow: "0 10px 25px -5px rgba(20, 20, 20, 0.08)",
            fontFamily: "inherit",
            fontSize: "13.5px",
            fontWeight: 500,
            padding: "12px 14px",
            maxWidth: "380px",
          },
          success: {
            iconTheme: {
              primary: "#16A34A",
              secondary: "#FFFFFF",
            },
          },
          error: {
            iconTheme: {
              primary: "#DC2626",
              secondary: "#FFFFFF",
            },
          },
        }}
      >
        {(t) => (
          <ToastBar toast={t}>
            {({ icon, message }) => (
              <div className="flex w-full items-center gap-2.5">
                {icon}
                <div className="flex-1 leading-snug">{message}</div>
                {t.type !== "loading" && (
                  <button
                    type="button"
                    onClick={() => toast.dismiss(t.id)}
                    aria-label="Close notification"
                    className="shrink-0 rounded-full p-1 text-[#655F59] transition-colors hover:bg-[#F8F3EC] hover:text-[#141414]"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            )}
          </ToastBar>
        )}
      </Toaster>

      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* About Page */}
        <Route path="/about" element={<About />} />

        {/* Redirect legacy /programs and /offline-courses routes */}
        <Route
          path="/programs"
          element={<Navigate to="/offline-program/full-stack-development" replace />}
        />
        <Route
          path="/offline-courses"
          element={<Navigate to="/offline-program/full-stack-development" replace />}
        />
        <Route
          path="/offline-courses/*"
          element={<Navigate to="/offline-program/full-stack-development" replace />}
        />
        <Route
          path="/offline-program"
          element={<Navigate to="/offline-program/full-stack-development" replace />}
        />
        <Route
          path="/offline-program/mern-stack-development"
          element={<MERNStackDevelopment />}
        />
        <Route
          path="/offline-program/web-development"
          element={<WebDevelopment />}
        />

        <Route
          path="/offline-program/ui-ux-design"
          element={<UIUXDesign />}
        />
        <Route
          path="/offline-program/mobile-app-development"
          element={<MobileAppDevelopment />}
        />
        <Route
          path="/offline-program/python-programming"
          element={<PythonProgramming />}
        />
        <Route
          path="/offline-program/data-structures-algorithms"
          element={<DataStructuresAlgorithms />}
        />
        <Route
          path="/offline-program/internship-program"
          element={<InternshipProgram />}
        />
        <Route
          path="/offline-program/:courseSlug"
          element={<CourseDetails />}
        />

        <Route path="/corporate-training" element={<CorporateTraining />} />
        <Route path="/career" element={<Career />} />

        <Route path="/contact" element={<Contact />} />

        {/* Redirect legacy /apply route gracefully */}
        <Route path="/apply" element={<Navigate to="/" replace />} />
      </Routes>

      <AcademyEnquiryModal isOpen={isEnquiryOpen} onClose={closeEnquiry} />
      <ScrollToTop />
    </BrowserRouter>
  );
};

function App() {
  return (
    <EnquiryModalProvider>
      <AppContent />
    </EnquiryModalProvider>
  );
}

export default App;
