import React, { useState, useCallback } from "react";

import AboutPage from "./components/AboutPage";
import InputField from "./components/InputField";
import Loader from "./components/Loader";
import TextAreaField from "./components/TextAreaField";
import type { CarSpecs } from "./types/types";
import {
  type DiagnosisResult,
  getDiagnosisAndRecommendations,
  getCarInfo,
} from "./services/geminiService";

type Page = "home" | "about";

const App: React.FC = () => {
  const [page, setPage] = useState<Page>("home");

  const [carMake, setCarMake] = useState("");
  const [carModel, setCarModel] = useState("");
  const [carYear, setCarYear] = useState("");
  const [problemDescription, setProblemDescription] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [carSpecs, setCarSpecs] = useState<CarSpecs | null>(null);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!carMake || !carModel || !carYear || !problemDescription) {
        setError("გთხოვთ, შეავსოთ ყველა ველი.");
        return;
      }
      setIsLoading(true);
      setError(null);
      setResult(null);
      setCarSpecs(null);

      try {
        const [diagnosisResult, carInfoResult] = await Promise.all([
          getDiagnosisAndRecommendations(
            carMake,
            carModel,
            carYear,
            problemDescription,
          ),
          getCarInfo(carMake, carModel, carYear),
        ]);

        setResult(diagnosisResult);

        if (carInfoResult) {
          setCarSpecs(carInfoResult.specs);
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setError(err.message || "დაფიქსირდა უცნობი შეცდომა.");
      } finally {
        setIsLoading(false);
      }
    },
    [carMake, carModel, carYear, problemDescription],
  );

  const renderHomePage = () => (
    <>
      <header className="text-center mb-10">
        <div className="flex items-center justify-center gap-4 mb-2">
          <span className="material-symbols-outlined text-5xl sm:text-6xl text-blue-600">
            build_circle
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Avto Mrcheveli
          </h1>
        </div>
        <p className="mt-2 text-lg text-gray-600">
          თქვენი AI მრჩეველი თბილისში
        </p>
      </header>

      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-200 mb-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <InputField
              id="carMake"
              label="მანქანის მარკა"
              value={carMake}
              onChange={(e) => setCarMake(e.target.value)}
              placeholder="მაგ: Toyota"
            />
            <InputField
              id="carModel"
              label="მოდელი"
              value={carModel}
              onChange={(e) => setCarModel(e.target.value)}
              placeholder="მაგ: Prius"
            />
            <InputField
              id="carYear"
              label="გამოშვების წელი"
              type="number"
              value={carYear}
              onChange={(e) => setCarYear(e.target.value)}
              placeholder="მაგ: 2015"
            />
          </div>
          <TextAreaField
            id="problemDescription"
            label="აღწერეთ პრობლემა ან სიმპტომები"
            value={problemDescription}
            onChange={(e) => setProblemDescription(e.target.value)}
            placeholder="მაგ: დამუხრუჭებისას ისმის ხმაური, ძრავი არათანაბრად მუშაობს..."
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {isLoading ? "ანალიზი..." : "დიაგნოსტიკა და რეკომენდაცია"}
          </button>
        </form>
      </div>

      {isLoading && <Loader />}

      {error && (
        <div
          className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md shadow-md"
          role="alert"
        >
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className="space-y-8 animate-fade-in">
          {carSpecs && (
            <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
                <span className="material-symbols-outlined text-blue-600 mr-2">
                  info
                </span>{" "}
                მანქანის მახასიათებლები
              </h2>
              <ul className="list-none space-y-2 text-gray-700">
                <li className="flex justify-between border-b pb-2">
                  <span className="font-medium text-gray-600">
                    გამოშვების წელი:
                  </span>{" "}
                  <span className="font-semibold text-gray-900">{carYear}</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span className="font-medium text-gray-600">
                    ძრავის მოცულობა:
                  </span>{" "}
                  <span className="font-semibold text-gray-900">
                    {carSpecs.engineSize}
                  </span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span className="font-medium text-gray-600">
                    ცხენის ძალა:
                  </span>{" "}
                  <span className="font-semibold text-gray-900">
                    {carSpecs.horsepower}
                  </span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span className="font-medium text-gray-600">
                    ბრუნვის მომენტი:
                  </span>{" "}
                  <span className="font-semibold text-gray-900">
                    {carSpecs.torque}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium text-gray-600">წონა:</span>{" "}
                  <span className="font-semibold text-gray-900">
                    {carSpecs.weight}
                  </span>
                </li>
              </ul>
            </section>
          )}

          <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="material-symbols-outlined text-blue-600 mr-3">
                neurology
              </span>{" "}
              AI დიაგნოსტიკა
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {result.diagnosis}
            </p>
          </section>

          {result.recommendations.length > 0 && (
            <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="material-symbols-outlined text-blue-600 mr-3">
                  handyman
                </span>{" "}
                ხელოსნების რეკომენდაცია
              </h2>
              <div className="space-y-6">
                {result.recommendations.map((shop, index) => {
                  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.name}, ${shop.address}`)}`;
                  return (
                    <div
                      key={index}
                      className="border border-gray-200 p-5 rounded-xl bg-slate-50 hover:shadow-lg hover:border-blue-300 transition-all duration-300"
                    >
                      <h3 className="text-xl font-semibold text-gray-900">
                        {shop.name}
                      </h3>
                      <div className="mt-3 space-y-2 text-gray-700">
                        <p className="flex items-start">
                          <span className="material-symbols-outlined text-gray-500 mr-2.5 text-lg">
                            location_on
                          </span>{" "}
                          {shop.address}
                        </p>
                        <p className="flex items-center">
                          <span className="material-symbols-outlined text-gray-500 mr-2.5 text-lg">
                            phone
                          </span>{" "}
                          {shop.phone}
                        </p>
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors group"
                        >
                          <span className="material-symbols-outlined mr-1.5 group-hover:animate-bounce">
                            map
                          </span>{" "}
                          მარშრუტი Google Maps-ზე
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {result.groundingSources.length > 0 && (
            <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="material-symbols-outlined text-blue-600 mr-3">
                  link
                </span>{" "}
                ინფორმაციის წყაროები
              </h2>
              <ul className="list-disc list-inside space-y-2">
                {result.groundingSources.map((source, index) => (
                  <li key={index} className="text-gray-700">
                    <a
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                      title={source.uri}
                    >
                      {source.title || new URL(source.uri).hostname}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <main className="w-full max-w-4xl grow">
        {page === "home" ? (
          renderHomePage()
        ) : (
          <AboutPage onNavigateHome={() => setPage("home")} />
        )}
      </main>
      <footer className="w-full max-w-4xl text-center py-6 mt-8 border-t border-gray-200">
        <nav className="flex justify-center items-center space-x-6 text-gray-600">
          <button
            onClick={() => setPage("home")}
            className="hover:text-blue-600 hover:underline"
          >
            მთავარი
          </button>
          <button
            onClick={() => setPage("about")}
            className="hover:text-blue-600 hover:underline"
          >
            ჩვენს შესახებ
          </button>
        </nav>
        <p className="text-sm text-gray-500 mt-4">
          &copy; {new Date().getFullYear()} Avto Mrcheveli. ყველა უფლება
          დაცულია.
        </p>
      </footer>
    </div>
  );
};

export default App;
