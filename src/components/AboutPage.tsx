import React from 'react';

interface AboutPageProps {
  onNavigateHome: () => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigateHome }) => {
  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
        <header className="text-center mb-10">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                ჩვენს შესახებ
            </h1>
            <p className="mt-2 text-lg text-gray-600">ყველაფერი "ავტო მრჩეველის" შესახებ</p>
        </header>

        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-200 space-y-8">
            <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <span className="material-symbols-outlined text-blue-600 mr-3">groups</span> ვინ ვართ ჩვენ?
                </h2>
                <p className="text-gray-700 leading-relaxed">
                    "ავტო მრჩეველი" არის ინოვაციური პლატფორმა, შექმნილი თბილისელი მძღოლების დასახმარებლად. ჩვენი მიზანია, გავამარტივოთ ავტომობილის მოვლისა და შეკეთების პროცესი, დავზოგოთ თქვენი დრო და ნერვები. ჩვენ ვიყენებთ უახლეს ხელოვნური ინტელექტის (AI) ტექნოლოგიას, რათა მოგაწოდოთ სწრაფი, სანდო და სასარგებლო ინფორმაცია.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <span className="material-symbols-outlined text-blue-600 mr-3">rocket_launch</span> ჩვენი მისია
                </h2>
                <p className="text-gray-700 leading-relaxed">
                    ჩვენი მისიაა, გავხადოთ ავტომობილის ტექნიკური მომსახურება გამჭვირვალე და ხელმისაწვდომი ყველასთვის. გვსურს, რომ ყველა მძღოლს ჰქონდეს სანდო ციფრული ასისტენტი, რომელიც დაეხმარება პრობლემის დროულად იდენტიფიცირებასა და საუკეთესო გადაწყვეტილების მიღებაში.
                </p>
            </section>
            
            <div className="text-center pt-4">
                <button
                    onClick={onNavigateHome}
                    className="w-full sm:w-auto flex justify-center items-center mx-auto px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                >
                    <span className="material-symbols-outlined mr-2">arrow_back</span> მთავარ გვერდზე დაბრუნება
                </button>
            </div>
        </div>
    </div>
  );
};

export default AboutPage;