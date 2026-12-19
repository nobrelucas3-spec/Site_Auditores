import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { syncAddressBar } from './services/shareUrls';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import News from './pages/News';
import Article from './pages/Article';
import Audit from './pages/Audit';
import UnderConstruction from './components/UnderConstruction';
import Institucional from './pages/Institucional';
import Contact from './pages/Contact';
import Agreements from './pages/Agreements';
import Transparency from './pages/Transparency';
import JoinUs from './pages/JoinUs';
import Gallery from './pages/Gallery';
import JuridicalAnalysis from './pages/JuridicalAnalysis';
import TechnicalAnalysisList from './pages/TechnicalAnalysisList';
import MemberLogin from './pages/MemberLogin';
import MemberDashboard from './pages/MemberDashboard';
import FinancialDashboard from './pages/FinancialDashboard';
import FirstAccess from './pages/FirstAccess';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import FinancialDetailed from './pages/FinancialDetailed';
import AdminDocuments from './pages/AdminDocuments';
import MemberDocuments from './pages/MemberDocuments';
import ArticlesList from './pages/ArticlesList';
import Publications from './pages/Publications';
import ArticleCalicesPrivilegio from './pages/ArticleCalicesPrivilegio';
import MembershipSuccess from './pages/MembershipSuccess';
import MembershipFichaView from './pages/MembershipFichaView';
import AdminPortal from './pages/AdminPortal';
import Conacon from './pages/Conacon';
import MemberAnnouncements from './pages/MemberAnnouncements';
import ArticleTetoRemuneratorio from './pages/ArticleTetoRemuneratorio';
import MemberPautas from './pages/MemberPautas';
import MemberDeclaration from './pages/MemberDeclaration';
import ValidateDeclaration from './pages/ValidateDeclaration';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
    syncAddressBar(pathname);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen font-sans text-slate-900">
          <Header />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />

              {/* Rotas Institucionais */}
              <Route path="/institucional/quem-somos" element={<Institucional type="quem-somos" />} />
              <Route path="/institucional/estatuto" element={<Institucional type="estatuto" />} />
              <Route path="/institucional/diretoria" element={<Institucional type="diretoria" />} />

              {/* Rotas de Comunicação */}
              <Route path="/news" element={<News />} />
              <Route path="/news/:id" element={<Article />} />
              <Route path="/auditorias/:id" element={<Audit />} />

              <Route path="/comunicacao/artigos" element={<ArticlesList />} />
              <Route path="/comunicacao/artigos/:id" element={<Article />} />
              <Route path="/comunicacao/fotos" element={<Gallery type="fotos" />} />
              <Route path="/comunicacao/videos" element={<Gallery type="videos" />} />
              <Route path="/comunicacao/publicacoes" element={<Publications />} />

              {/* Outras Páginas */}
              <Route path="/associe-se" element={<JoinUs />} />
              <Route path="/associe-se/sucesso" element={<MembershipSuccess />} />
              <Route path="/filiados/ficha/:id" element={<MembershipFichaView />} />
              <Route path="/conacon" element={<Conacon />} />
              <Route path="/admin" element={<AdminPortal />} />
              <Route path="/admin/solicitacoes" element={<AdminPortal />} />
              <Route path="/admin/documentos" element={<AdminPortal />} />
              <Route path="/transparencia" element={<Transparency />} />
              <Route path="/convenios" element={<Agreements />} />
              <Route path="/contato" element={<Contact />} />

              {/* Área do Filiado */}
              <Route path="/area-do-filiado" element={<MemberLogin />} />
              <Route path="/area-do-filiado/dashboard" element={<MemberDashboard />} />
              <Route path="/area-do-filiado/declaracao" element={<MemberDeclaration />} />
              <Route path="/area-do-filiado/pautas" element={<MemberPautas />} />
              <Route path="/validar-declaracao" element={<ValidateDeclaration />} />
              <Route path="/area-do-filiado/documentos" element={<MemberDocuments />} />
              <Route path="/area-do-filiado/financeiro" element={<FinancialDashboard />} />
              <Route path="/area-do-filiado/financeiro/detalhes" element={<FinancialDetailed />} />
              <Route path="/area-do-filiado/informativos" element={<MemberAnnouncements />} />
              <Route path="/area-do-filiado/analise-tecnica" element={<TechnicalAnalysisList />} />
              <Route path="/area-do-filiado/analise-tecnica/inversao-hierarquica" element={<JuridicalAnalysis />} /> {/* Specific Article */}
              <Route path="/area-do-filiado/artigos" element={<ArticlesList />} />
              <Route path="/comunicacao/artigos/teto-remuneratorio-pe" element={<ArticleTetoRemuneratorio />} />
              <Route path="/primeiro-acesso" element={<FirstAccess />} />
              <Route path="/esqueci-senha" element={<ForgotPassword />} />
              <Route path="/redefinir-senha" element={<ResetPassword />} />

              {/* Fallback */}
              <Route path="/services" element={<Agreements />} /> {/* Redirect services to agreements or keep as placeholder */}
              <Route path="/about" element={<Institucional type="quem-somos" />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </HashRouter>
    </HelmetProvider>
  );
};

export default App;