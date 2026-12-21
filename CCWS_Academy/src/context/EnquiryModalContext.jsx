import { createContext, useCallback, useContext, useState } from "react";

const EnquiryModalContext = createContext(null);

export const EnquiryModalProvider = ({ children }) => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const openEnquiry = useCallback(() => {
    setIsEnquiryOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsEnquiryOpen(false);
  }, []);

  return (
    <EnquiryModalContext.Provider
      value={{ isEnquiryOpen, openEnquiry, closeEnquiry }}
    >
      {children}
    </EnquiryModalContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useEnquiryModal = () => {
  const context = useContext(EnquiryModalContext);
  if (!context) {
    throw new Error("useEnquiryModal must be used within EnquiryModalProvider");
  }
  return context;
};
