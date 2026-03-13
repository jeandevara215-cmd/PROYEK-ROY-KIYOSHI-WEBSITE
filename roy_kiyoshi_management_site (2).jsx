import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function RoyKiyoshiManagement() {
  const [introFinished, setIntroFinished] = useState(false);

  const shows = [
    {
      title: "Paranormal Investigation",
      img: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Roy_Kiyoshi.jpg",
      video: "https://www.youtube.com/embed/QJBKgE2bbwc"
    },
    {
      title: "Mystic Experience",
      img: "https://akcdn.detik.net.id/visual/2020/03/11/913ed10e-2198-4053-9fb2-daa0d077cfd2_11.jpeg?w=720",
      video: "https://www.youtube.com/embed/5-msa43frbs"
    },
    {
      title: "Spiritual Consultation",
      img: "https://pict.sindonews.net/dyn/850/pena/news/2021/10/21/700/575040/roy-kiyoshi-ngaku-bisa-lihat-hantu-sejak-kecil-ibunya-pernah-kesurupan-kgh.jpg",
      video: "https://www.youtube.com/embed/QJBKgE2bbwc"
    }
  ];

  const handleImageError = (e) => {
    e.currentTarget.style.display = "none";
  };

  /* NETFLIX STYLE INTRO */
  if (!introFinished) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          playsInline
          onEnded={() => setIntroFinished(true)}
          className="absolute w-full h-full object-cover opacity-60"
          src="https://cdn.coverr.co/videos/coverr-dark-smoke-5174/1080p.mp4"
        />

        <div className="absolute inset-0 bg-black/80" />

        <motion.h1
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4 }}
          className="relative text-6xl md:text-8xl font-black text-red-600 tracking-[0.25em] drop-shadow-[0_0_25px_rgba(220,38,38,0.8)]"
        >
          ROY KIYOSHI
        </motion.h1>

        <Button
          onClick={() => setIntroFinished(true)}
          className="absolute bottom-10 right-10 bg-red-600 hover:bg-red-700"
        >
          Skip Intro
        </Button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* MOVING HORROR FOG */}
      <motion.div
        className="pointer-events-none absolute w-[1000px] h-[1000px] bg-white/5 blur-[240px] rounded-full"
        animate={{ x: ["-30%", "20%", "-30%"], y: ["0%", "20%", "0%"] }}
        transition={{ duration: 30, repeat: Infinity }}
      />

      {/* NAVBAR */}
      <header className="fixed w-full z-20 flex items-center justify-between px-10 py-5 bg-gradient-to-b from-black to-transparent">
        <h1 className="text-2xl font-bold text-red-600 tracking-widest">
          ROY KIYOSHI MANAGEMENT
        </h1>

        <nav className="space-x-8 text-sm text-gray-300">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#shows" className="hover:text-white">Shows</a>
          <a href="#talent" className="hover:text-white">Talent</a>
          <a href="#booking" className="hover:text-white">Booking</a>
        </nav>
      </header>

      {/* HERO NETFLIX STYLE */}
      <section
        id="home"
        className="relative h-screen flex items-center px-12"
        style={{
          backgroundImage:
            "url('https://akcdn.detik.net.id/visual/2020/03/11/913ed10e-2198-4053-9fb2-daa0d077cfd2_11.jpeg?w=1200')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative max-w-2xl"
        >
          <h2 className="text-7xl font-black mb-6 leading-tight">
            Roy Kiyoshi
            <br />
            Supernatural
          </h2>

          <p className="text-gray-300 mb-8 text-lg">
            Dive into paranormal investigations, supernatural mysteries,
            and mystical experiences with Indonesia's most famous
            spiritual figure.
          </p>

          <div className="flex gap-4">
            <Button className="bg-white text-black hover:bg-gray-200">
              ▶ Watch Shows
            </Button>

            <Button className="bg-red-600 hover:bg-red-700">
              Book Talent
            </Button>
          </div>
        </motion.div>
      </section>

      {/* NETFLIX STYLE SHOW CAROUSEL */}
      <section id="shows" className="px-12 py-20">
        <h3 className="text-3xl font-bold mb-8">Supernatural Shows</h3>

        <div className="flex gap-6 overflow-x-auto pb-4">
          {shows.map((show, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className="min-w-[280px]"
            >
              <Card className="bg-zinc-900 border-none overflow-hidden hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] transition">
                {show.img && (
                  <img
                    src={show.img}
                    alt={show.title}
                    onError={handleImageError}
                    className="w-full h-44 object-cover"
                  />
                )}

                <CardContent className="p-4 space-y-3">
                  <p className="font-semibold">{show.title}</p>

                  {show.video && (
                    <div className="aspect-video w-full">
                      <iframe
                        className="w-full h-full rounded"
                        src={show.video}
                        title={show.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TALENT */}
      <section id="talent" className="px-12 py-20">
        <h3 className="text-3xl font-bold mb-8">Featured Talent</h3>

        <div className="max-w-sm">
          <Card className="bg-zinc-900 border-none overflow-hidden hover:shadow-[0_0_40px_rgba(220,38,38,0.5)]">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/3b/Roy_Kiyoshi.jpg"
              alt="Roy Kiyoshi"
              onError={handleImageError}
              className="w-full h-72 object-cover"
            />

            <CardContent className="p-6">
              <h4 className="text-xl font-semibold">Roy Kiyoshi</h4>
              <p className="text-gray-400 text-sm mt-2">
                Indonesian paranormal personality known for supernatural
                investigations, indigo abilities, and mystical media shows.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="px-12 py-20 bg-zinc-950">
        <h3 className="text-3xl font-bold mb-8">Booking Talent</h3>

        <div className="max-w-xl space-y-4">
          <input className="w-full p-3 bg-zinc-800 rounded" placeholder="Your Name" />
          <input className="w-full p-3 bg-zinc-800 rounded" placeholder="Company" />
          <input className="w-full p-3 bg-zinc-800 rounded" placeholder="Email" />
          <textarea className="w-full p-3 bg-zinc-800 rounded" placeholder="Event Details" />

          <Button className="bg-red-600 hover:bg-red-700 w-full">
            Submit Booking
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 py-12">
        <p>© {new Date().getFullYear()} Roy Kiyoshi Management</p>
        <p>Managers: Lany Candrawati & Arie Margaretha</p>
        <p>Editor & Website Handler: Devara Ariesta</p>
      </footer>

    </div>
  );
}
