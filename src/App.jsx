import Header from "./components/Header";
import Hero from "./components/Hero";
import IntroCards from "./components/IntroCards";
import Method from "./components/Method";
import TimelineSection from "./components/TimelineSection";
import Contemporary from "./components/Contemporary";
import Atlas from "./components/Atlas";
import Glossary from "./components/Glossary";
import SourceMethod from "./components/SourceMethod";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white selection:bg-amber-300 selection:text-slate-950">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(251,191,36,.14),transparent_26%),radial-gradient(circle_at_80%_0%,rgba(244,63,94,.12),transparent_28%),radial-gradient(circle_at_50%_100%,rgba(34,211,238,.08),transparent_30%)]" />
      <Header />
      <Hero />
      <IntroCards />
      <Method />
      <TimelineSection />
      <Contemporary />
      <Atlas />
      <Glossary />
      <SourceMethod />
      <Footer />
    </main>
  );
}
