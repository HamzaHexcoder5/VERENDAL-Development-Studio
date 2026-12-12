import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SiteContentProvider } from './site-content.jsx';
import PageReveal from './components/PageReveal.jsx';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import Industries from './pages/Industries.jsx';
import CaseStudies from './pages/CaseStudies.jsx';
import ContactPage from './pages/ContactPage.jsx';
import ProsePage from './pages/ProsePage.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <SiteContentProvider>
      <BrowserRouter>
        <PageReveal>
          <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="industries" element={<Industries />} />
            <Route path="case-studies" element={<CaseStudies />} />
            <Route path="technology" element={<ProsePage page="technology" />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="privacy" element={<ProsePage page="privacy" />} />
            <Route path="terms" element={<ProsePage page="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          </Routes>
        </PageReveal>
      </BrowserRouter>
    </SiteContentProvider>
  );
}
