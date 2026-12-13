import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import { AuthProvider } from "./context/AuthContext";
import { EquipmentProvider } from "./context/EquipmentContext";
import { SoftwareProvider } from "./context/SoftwareContext";
import { LaboratoryProvider } from "./context/LaboratoryContext";
import { BookingProvider } from "./context/BookingContext";

import { NotificationProvider } from "./context/NotificationContext";
import { DocumentProvider } from "./context/DocumentContext";
import { ServiceProvider } from "./context/ServiceContext";
import { CollaborationProvider } from "./context/CollaborationContext";
import { UserProvider } from "./context/UserContext";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <UserProvider>
            <EquipmentProvider>
              <SoftwareProvider>
                <LaboratoryProvider>
                  <BookingProvider>
                    <DocumentProvider>
                      <ServiceProvider>
                        <CollaborationProvider>
                          <App />
                        </CollaborationProvider>
                      </ServiceProvider>
                    </DocumentProvider>
                  </BookingProvider>
                </LaboratoryProvider>
              </SoftwareProvider>
            </EquipmentProvider>
          </UserProvider>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);