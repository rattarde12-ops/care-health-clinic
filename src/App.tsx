import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutDoctorPage } from './pages/AboutDoctorPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { DiagnosticsPage } from './pages/DiagnosticsPage';
import { PatientResourcesPage } from './pages/PatientResourcesPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-doctor" element={<AboutDoctorPage />} />
          <Route path="/treatments" element={<TreatmentsPage />} />
          <Route path="/diagnostics" element={<DiagnosticsPage />} />
          <Route path="/patient-resources" element={<PatientResourcesPage />} />
          <Route path="/book-appointment" element={<BookAppointmentPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
          <Route path="/medical-disclaimer" element={<LegalPage type="disclaimer" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
