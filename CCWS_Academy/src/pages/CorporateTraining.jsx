import Footer from "../components/layout/Footer";

const CorporateTraining = () => {
  return (
    <>
      <main className="min-h-[65vh] bg-[#FFFDFA] flex items-center justify-center px-6 py-24">
        <div className="max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#EA580C] mb-3">
            CCWS Academy
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#141414] mb-4">
            Corporate Training
          </h1>
          <p className="text-[#655F59] text-base md:text-lg leading-relaxed">
            Customized technical upskilling and hands-on engineering workshops
            for enterprise teams. Full program details coming soon.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CorporateTraining;
