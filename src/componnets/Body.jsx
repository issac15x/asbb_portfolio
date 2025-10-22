import { useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function Body() {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("asbbsports@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isArabic = language === "ar";

  const trainers = isArabic
    ? {
        "الكيك بوكسينغ": [
          { name: "يوسف حوية", specialty: "مدرب كيك بوكسينغ متقدم" },
          { name: "بوزار حمزة", specialty: "مدرب كيك بوكسينغ متقدم" },
          { name: "الكبير إسحاق", specialty: "مدرب كيك بوكسينغ" },
          { name: "حطابي رياض", specialty: "مدرب كيك بوكسينغ" },
        ],
        "المواي تاي": [
          { name: "يوسف حوية", specialty: "مواي تاي وتقوية بدنية" },
          { name: "بوزار حمزة", specialty: "مواي تاي وتقوية بدنية" },
          { name: "الكبير إسحاق", specialty: "مواي تاي وتقوية بدنية" },
          { name: "حطابي رياض", specialty: "مواي تاي وتقوية بدنية" },
        ],
        "اللياقة البدنية": [
          {
            name: "الكبير إسحاق",
            specialty: "خبير كمال الأجسام وتمارين الكارديو",
          },
          {
            name: "حطابي رياض",
            specialty: "خبير كمال الأجسام وتمارين الكارديو",
          },
        ],
        الجودو: [],
        الملاكمة: [],
        الأيكيدو: [],
      }
    : {
        Kickboxing: [
          { name: "Youcef Hawya", specialty: "Advanced Kickboxing" },
          { name: "Bozar Hamza", specialty: "Advanced Kickboxing" },
          { name: "Elkebir ishak", specialty: "Kickboxing Coach" },
          { name: "Hatabi riath", specialty: "Advanced Kickboxing" },
        ],
        "Muay Thai": [
          { name: "Youcef Hawya", specialty: "Muay Thai Instructor" },
          { name: "Bozar Hamza", specialty: "Muay Thai & Conditioning" },
          { name: "Elkebir ishak", specialty: "Muay Thai & Conditioning" },
          { name: "Hatabi riath", specialty: "Muay Thai & Conditioning" },
        ],
        Fitness: [
          {
            name: "Elkebir ishak",
            specialty: "Bodybuilding Expert and Cardio Expert",
          },
          { name: "Hatabi riath", specialty: "Functional Training" },
        ],
        Judo: [],
        Box: [],
        Aikido: [],
      };

  const toggleCategory = (category) => {
    setOpenCategory(openCategory === category ? null : category);
  };

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-black text-white min-h-screen"
    >
      <section className="relative flex flex-col items-center justify-center text-center py-32 overflow-hidden">
        {/* Background image with parallax */}
        <div
          className="absolute inset-0 bg-fixed bg-center bg-cover"
          style={{
            backgroundImage:
              "url('https://wallsdesk.com/wp-content/uploads/2016/11/Pictures-of-Muhammad-Ali.jpg')",

            filter: "brightness(0.7)",
          }}
        ></div>

        {/* Red overlay gradient for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-red-900/70"></div>

        {/* Hero text content */}
        <div className="relative z-10 px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-red-500 hover:text-red-300 transition duration-300">
            {isArabic ? "مرحبا بك في نادي الوفاق الرياضي" : "Welcome to ASBB "}
          </h1>
          <p className="max-w-3xl text-lg text-gray-300 mb-8 mx-auto">
            {isArabic
              ? "تحدَّ نفسك. ابنِ قوتك. أطلق العنان للوحش الذي بداخلك. انضم إلى أقوى تجربة تدريب في العالم."
              : "Push your limits. Build strength. Unleash your inner beast. Join the most intense fitness experience in town."}
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition">
            {isArabic ? "ابدأ التدريب" : "Start Training"}
          </button>
        </div>
      </section>

      {/* Programs */}
      <section
        id="programs"
        className="py-20 px-6 max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold text-red-500 mb-10">
          {isArabic ? "برامجنا" : "Our Programs"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {(isArabic
            ? [
                {
                  title: "تمارين القوة",
                  desc: "قم ببناء العضلات وزيادة القوة باستخدام معداتنا المتطورة.",
                },
                {
                  title: "الكارديو والقدرة على التحمل",
                  desc: "زد من لياقتك وحرّق الدهون من خلال جلسات الكارديو المكثفة.",
                },
                {
                  title: "الفنون القتالية",
                  desc: "تعلم الانضباط والدقة والدفاع عن النفس مع أفضل المدربين.",
                },
                {
                  title: "تمارين المرونة",
                  desc: "حسّن مرونتك وتجنب الإصابات من خلال تمارين الإطالة المنتظمة.",
                },
                {
                  title: "التغذية الصحية",
                  desc: "احصل على خطط غذائية مصممة خصيصاً لأهدافك البدنية.",
                },
                {
                  title: "اللياقة الجماعية",
                  desc: "شارك في جلسات جماعية ممتعة تعزز الحماس وروح الفريق.",
                },
              ]
            : [
                {
                  title: "Strength Training",
                  desc: "Build power and muscle mass with our advanced equipment.",
                },
                {
                  title: "Cardio & Endurance",
                  desc: "Increase stamina and burn fat through intense cardio sessions.",
                },
                {
                  title: "Martial Arts",
                  desc: "Learn discipline, precision, and self-defense with our expert coaches.",
                },
                {
                  title: "Flexibility Training",
                  desc: "Improve your range of motion and prevent injuries with guided stretching.",
                },
                {
                  title: "Nutrition Coaching",
                  desc: "Get personalized meal plans to fuel your fitness and recovery.",
                },
                {
                  title: "Group Fitness",
                  desc: "Join energetic group sessions that boost motivation and teamwork.",
                },
              ]
          ).map((p) => (
            <div
              key={p.title}
              className="bg-zinc-900 p-8 rounded-xl shadow-md hover:scale-105 transition-transform"
            >
              <h3 className="text-2xl font-bold mb-3 text-red-400">
                {p.title}
              </h3>
              <p className="text-gray-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trainers */}
      <section id="trainers" className="py-20 px-6 bg-zinc-950 text-center">
        <h2 className="text-4xl font-bold text-red-500 mb-10">
          {isArabic ? "مدربونا" : "Meet Our Trainers"}
        </h2>
        <div className="max-w-4xl mx-auto flex flex-col gap-6 items-center">
          {Object.entries(trainers).map(([category, members]) => (
            <div key={category} className="w-full">
              <button
                onClick={() => toggleCategory(category)}
                className="w-full flex justify-between items-center bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-xl font-semibold text-lg transition "
              >
                {category}
                <span className="text-xl">
                  {openCategory === category ? "−" : "+"}
                </span>
              </button>

              {openCategory === category && (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
                  {members.map((t) => (
                    <div
                      key={t.name}
                      className="bg-zinc-900 p-6 rounded-xl shadow-md text-center hover:scale-105 transition-transform"
                    >
                      <h4 className="text-2xl font-bold mb-2 text-red-400">
                        {t.name}
                      </h4>
                      <p className="text-gray-400">{t.specialty}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-20 px-6 bg-zinc-950 text-center border-t border-red-700"
      >
        <h2 className="text-4xl font-bold text-red-500 mb-8">
          {isArabic ? "اتصل بنا" : "Contact Us"}
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-10">
          {isArabic
            ? "هل لديك أسئلة أو ترغب في التواصل معنا؟ يسعدنا سماعك!"
            : "Have questions or want to get in touch with us? We’d love to hear from you!"}
        </p>

        <div className="max-w-xl mx-auto bg-zinc-900 p-8 rounded-xl shadow-md">
          <div className="mt-10 text-gray-400 space-y-2">
            <p>
              {isArabic
                ? "نادي ASBB، بورقيقة، الجزائر"
                : "ASBB Gym, Borika, Algeria"}
            </p>
            <p>📞 +213 554 04 09 12</p>
            <p
              onClick={handleCopyEmail}
              className="cursor-pointer hover:text-red-500 transition inline-block"
            >
              ✉️ asbbsports@gmail.com{" "}
              {copied && (
                <span className="text-green-400 ml-2">
                  {isArabic ? "تم النسخ!" : "Copied!"}
                </span>
              )}
            </p>
          </div>
        </div>
      </section>

      <footer className="py-8 bg-black text-center text-gray-400 text-sm border-t border-zinc-800">
        <p className="mb-3">
          {isArabic
            ? "© 2025 نادي الوفاق الرياضي. جميع الحقوق محفوظة."
            : "© 2025 ASBB Gym. All rights reserved."}
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-3">
          <span>{isArabic ? "تم التطوير بواسطة" : "Developed by"}</span>

          {/* Developer Button */}
          <a
            href="https://issacdev.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-full shadow-md transition-all hover:scale-105"
          >
            ISSAC15X
          </a>
        </div>

        {/* Email line */}
        <div className="mt-4">
          <a
            href="mailto:xissac15x@gmail.com"
            className="text-red-500 hover:text-red-400 font-medium transition"
          >
            xissac15x@gmail.com
          </a>
        </div>
      </footer>
    </main>
  );
}
