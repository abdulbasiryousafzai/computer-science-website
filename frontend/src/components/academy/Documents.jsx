import React, { useEffect, useMemo, useState } from "react";
import { FaFilePdf, FaEye } from "react-icons/fa";
import Header from "../home-page/Header";
import Footer from "../home-page/Footer";
import { fetchDownloads } from "../../lib/api-documents";

export default function Documents() {
  const [activePdf, setActivePdf] = useState(null);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);

  const openPdf = (pdfSrc) => setActivePdf(pdfSrc);
  const closePdf = () => setActivePdf(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchDownloads();
        setCards(Array.isArray(data?.data) ? data.data : data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const safeCards = useMemo(() => cards || [], [cards]);

  return (
    <>
      <Header />
      <main className="px-3 py-2  my-20 md:px-4 md:py-2">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Documents</h1>
          <p className="text-gray-600 mt-2">Browse and open the available PDF documents.</p>
        </div>

        {loading && safeCards.length === 0 ? (
          <div className="text-center text-gray-500 py-10">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {safeCards.map((card) => (
              <div key={card.id} className="bg-white rounded-2xl shadow-md border border-gray-100 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">{card.title}</h2>
                    <p className="text-gray-600 mt-2 text-sm">{card.description}</p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center border border-red-100">
                    <FaFilePdf className="text-red-600" />
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    onClick={() => openPdf(card.file)}
                    className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    <FaEye />
                    View PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PDF Modal */}
        {activePdf && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <FaFilePdf className="text-red-600" />
                  <span className="font-semibold text-gray-900">PDF Viewer</span>
                </div>
                <button
                  onClick={closePdf}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                >
                  Close
                </button>
              </div>

              <div className="p-4">
                <iframe title="PDF" src={activePdf} className="w-full h-[70vh] border border-gray-200 rounded-xl" />

                <div className="mt-3 flex justify-end">
                  <a href={activePdf} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline text-sm">
                    Open in new tab
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}



