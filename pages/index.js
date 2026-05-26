import { useEffect, useState } from "react";

export default function Home() {

  const [step, setStep] = useState(1);
  const [msisdn, setMsisdn] = useState("");
  const [pin, setPin] = useState("");
  const [txid, setTxid] = useState("");
  const [message, setMessage] = useState("");
  const [winnerIndex, setWinnerIndex] = useState(0);
  const [countdown, setCountdown] = useState(300);
  const [loading, setLoading] = useState(false);

  const winners = [
    "أحمد من دبي ربح آيفون 16 برو",
    "سارة من أبوظبي ربحت 10,000 درهم",
    "محمد من الشارقة ربح AirPods Pro",
    "فاطمة من العين ربحت الجائزة الكبرى"
  ];

  // WINNERS ROTATION
  useEffect(() => {

    const interval = setInterval(() => {

      setWinnerIndex((prev) =>
        prev + 1 >= winners.length ? 0 : prev + 1
      );

    }, 3000);

    return () => clearInterval(interval);

  }, []);

  // TIMER
  useEffect(() => {

    const timer = setInterval(() => {

      setCountdown((prev) => prev > 0 ? prev - 1 : 0);

    }, 1000);

    return () => clearInterval(timer);

  }, []);

  const minutes = Math.floor(countdown / 60);
  const seconds = countdown % 60;

  // CLICK ID
  const clickid =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("clickid")
      : "";

  // SEND PIN
  async function sendPin() {

    if (msisdn.length !== 9) {

      setMessage("يرجى إدخال رقم صحيح");
      return;

    }

    setLoading(true);
    setMessage("");

    const fullMsisdn = `971${msisdn}`;

    try {

      const res = await fetch("/api/request-pin", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          msisdn: fullMsisdn,
          clickid

        })

      });

      const data = await res.json();

      console.log("PIN RESPONSE:", data);

      if (data.success && data.txid) {

        setTxid(data.txid);

        setMessage("تم إرسال OTP");

        setStep(2);

      } else {

        setMessage(data.message || "PIN Failed");

      }

    } catch (err) {

      console.error(err);

      setMessage("حدث خطأ");

    }

    setLoading(false);

  }

  // VERIFY PIN
  async function verifyPin() {

    if (pin.length !== 4) {

      setMessage("يرجى إدخال رمز OTP مكون من 4 أرقام");
      return;

    }

    if (!txid) {

      setMessage("txid invalid");
      return;

    }

    setLoading(true);
    setMessage("");

    try {

      const res = await fetch("/api/verify-pin", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          txid,
          pin

        })

      });

      const data = await res.json();

      console.log("VERIFY RESPONSE:", data);

      setMessage(data.message);

      if (data.success) {

        setStep(3);

      }

    } catch (err) {

      console.error(err);

      setMessage("OTP Error");

    }

    setLoading(false);

  }

  return (

    <div
      dir="rtl"
      className="min-h-screen bg-gradient-to-b from-[#4c0d78] to-[#25063d] overflow-hidden text-white"
    >

      {/* TIMER */}
      <div className="fixed top-4 left-4 bg-red-600 px-3 py-2 rounded-full text-xs font-bold shadow-xl z-50">
        ⏰ {minutes}:{seconds.toString().padStart(2, "0")}
      </div>

      {/* HERO */}
      <div className="pt-8 px-4 text-center">

        <div className="inline-block bg-yellow-400 text-black px-5 py-2 rounded-full text-xs font-bold shadow-xl">
          🇦🇪 عرض حصري للإمارات
        </div>

        <h1 className="text-3xl md:text-4xl font-black mt-5 leading-tight">

          اربح

          <span className="text-yellow-400">
            {" "}آيفون 16 برو
          </span>

        </h1>

        <p className="text-sm md:text-base mt-4 font-semibold leading-relaxed opacity-90 max-w-md mx-auto">
          أدخل رقم هاتفك الآن للدخول في السحب والفوز بجوائز حصرية
        </p>

        <div className="text-5xl mt-4 animate-bounce">
          🎁
        </div>

      </div>

      {/* PRIZES */}
      <div className="grid grid-cols-3 gap-2 mt-6 px-3 max-w-md mx-auto">

        {/* AIRPODS */}
        <div className="bg-purple-700 border-2 border-yellow-400 rounded-2xl p-2 text-center shadow-xl">

          <img
            src="https://i.ibb.co/XZbtrpsJ/111851-sp880-airpods-Pro-2nd-gen.png"
            className="w-16 mx-auto"
          />

          <div className="font-bold text-[11px] mt-2">
            AirPods Pro
          </div>

        </div>

        {/* CASH */}
        <div className="bg-purple-700 border-2 border-yellow-400 rounded-2xl p-2 text-center shadow-xl">

          <img
            src="https://i.ibb.co/S7WWWXJN/cash.png"
            className="w-16 mx-auto"
          />

          <div className="font-bold text-[11px] mt-2">
            AED 10,000
          </div>

        </div>

        {/* IPHONE */}
        <div className="bg-purple-700 border-2 border-yellow-400 rounded-2xl p-2 text-center shadow-xl">

          <img
            src="https://i.ibb.co/B5tGx9x2/iphone-16.png"
            className="w-16 mx-auto"
          />

          <div className="font-bold text-[11px] mt-2">
            iPhone 16
          </div>

        </div>

      </div>

      {/* FORM */}
      <div className="bg-white text-black w-[92%] max-w-md mx-auto rounded-[30px] p-5 mt-8 shadow-2xl">

        <h2 className="text-center text-2xl font-black text-purple-700 mb-5">

          {step === 1
            ? "أدخل رقم هاتفك"
            : step === 2
            ? "أدخل رمز OTP"
            : "تم التسجيل"}

        </h2>

        {/* STEP 1 */}
        {step === 1 && (

          <>

            {/* PHONE */}
            <div className="flex flex-row-reverse bg-gray-200 rounded-[22px] overflow-hidden border-4 border-gray-300">

              {/* +971 */}
              <div
                dir="ltr"
                className="bg-gray-300 px-4 flex items-center justify-center text-xl font-black"
              >
                +971
              </div>

              {/* INPUT */}
              <input
                type="tel"
                maxLength={9}
                placeholder="5XXXXXXXX"
                className="flex-1 p-4 text-xl bg-gray-100 outline-none text-center font-bold"
                value={msisdn}
                onChange={(e) => {

                  const value = e.target.value.replace(/\D/g, "");
                  setMsisdn(value);

                }}
              />

            </div>

            {/* BUTTON */}
            <button
              onClick={sendPin}
              disabled={loading}
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-black text-2xl font-black py-4 rounded-[22px] mt-5 shadow-2xl transition-all duration-300 hover:scale-105"
            >

              {loading ? "..." : "اشترك الآن"}

            </button>

          </>

        )}

        {/* STEP 2 OTP */}
        {step === 2 && (

          <>

            {/* OTP INPUT */}
            <input
              type="tel"
              inputMode="numeric"
              maxLength={4}
              placeholder="أدخل رمز OTP"
              className="w-full p-4 rounded-[22px] border-4 border-gray-300 text-center text-xl font-black outline-none"
              value={pin}
              onChange={(e) => {

                const value = e.target.value.replace(/\D/g, "");

                if (value.length <= 4) {
                  setPin(value);
                }

              }}
            />

            {/* OTP INFO */}
            <div className="text-center text-xs text-gray-500 mt-3 font-bold">
              OTP يجب أن يكون مكون من 4 أرقام فقط
            </div>

            {/* VERIFY BUTTON */}
            <button
              onClick={verifyPin}
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-400 text-white text-2xl font-black py-4 rounded-[22px] mt-5 shadow-2xl transition-all duration-300 hover:scale-105"
            >

              {loading ? "..." : "تأكيد الرمز"}

            </button>

          </>

        )}

        {/* SUCCESS */}
        {step === 3 && (

          <div className="text-center">

            <div className="text-6xl mb-4">
              🎉
            </div>

            <h1 className="text-3xl font-black text-green-600">
              تم التسجيل بنجاح
            </h1>

            <p className="text-base mt-3 font-bold">
              تم تأكيد مشاركتك في السحب
            </p>

          </div>

        )}

        {/* MESSAGE */}
        <div className="text-center text-xs mt-4 text-purple-700 font-bold">
          {message}
        </div>

        {/* LIMITED */}
        <div className="text-center mt-6 text-purple-600 text-sm font-black">
          ⚡ عدد الفائزين محدود يومياً
        </div>

      </div>

      {/* LIVE WINNERS */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black/80 px-5 py-2 rounded-full text-[10px] md:text-xs font-bold shadow-2xl border border-white/20 backdrop-blur-lg whitespace-nowrap">

        {winners[winnerIndex]}

      </div>

      {/* DISCLAIMER */}
      <div className="text-center text-[10px] opacity-80 mt-8 mb-6 px-6 leading-loose">

        بالمتابعة، فإنك توافق على الاشتراك في الخدمات الترويجية.
        قد يتم تطبيق رسوم المشغل.

      </div>

    </div>

  );

}