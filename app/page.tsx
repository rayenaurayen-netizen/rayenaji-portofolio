import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />

      <section className="relative max-w-7xl mx-auto px-6 py-16">

        {/* Navbar */}
        <nav className="flex items-center justify-between mb-20">
          <div>
            <h1 className="text-2xl font-bold tracking-widest">
              RK
            </h1>
          </div>

          <div className="hidden md:flex gap-10 text-gray-300">
            <a href="#" className="hover:text-purple-400 transition">Home</a>
            <a href="#about" className="hover:text-purple-400 transition">About</a>
            <a href="#skills" className="hover:text-purple-400 transition">Skills</a>
            <a href="#social" className="hover:text-purple-400 transition">Social</a>
          </div>

          <a
            href="https://www.instagram.com/rayenajikaronia"
            target="_blank"
            className="px-5 py-2 rounded-xl border border-purple-500 hover:bg-purple-500/20 transition"
          >
            Contact
          </a>
        </nav>

        {/* Hero */}
        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Left */}
          <div>

            <div className="inline-block px-4 py-2 rounded-full border border-purple-500 text-purple-400 text-sm mb-6">
              CAPCUT CREATOR • VIDEO EDITOR
            </div>

            <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
              RAYENAJI <br />
              <span className="text-purple-500">
                KARONIA
              </span>
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl">
              Rayenaji Karonia adalah individu kreatif yang bergerak di bidang
              teknologi dan media digital. Dengan latar belakang Teknik Informatika,
              ia menggabungkan kreativitas visual dengan pemahaman teknologi untuk
              menciptakan karya yang modern, sederhana, dan berkarakter.
              Memiliki ketertarikan pada editing video, desain konten,
              serta pengembangan media digital dan inovasi di dunia internet.
            </p>

            <div className="flex flex-wrap gap-4">

              <a
                href="https://mobile.capcutshare.com/sv2/ZSxRUgT8S/"
                target="_blank"
                className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 transition"
              >
                Lihat Karya
              </a>

              <a
                href="#about"
                className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                Tentang Saya
              </a>

            </div>

          </div>

          {/* Right */}
          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute inset-0 bg-purple-500/30 blur-3xl rounded-full" />

              <div className="relative w-[330px] h-[450px] rounded-[2rem] overflow-hidden border border-purple-500/20 shadow-2xl shadow-purple-500/20">
                <Image
                  src="/profile.jpg"
                  alt="Rayenaji Karonia"
                  fill
                  className="object-cover"
                />
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Cards */}
      <section className="relative max-w-7xl mx-auto px-6 pb-20">

        <div className="grid md:grid-cols-3 gap-6">

          {/* About */}
          <div
            id="about"
            className="bg-zinc-900/70 border border-white/10 rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold mb-5 text-purple-400">
              ABOUT ME
            </h2>

            <p className="text-gray-400 leading-relaxed">
              Individu kreatif dengan minat pada teknologi,
              editing video, desain visual, dan pengembangan media digital.
              Berfokus pada pembuatan konten modern yang menggabungkan
              estetika visual dengan kreativitas dan inovasi.
            </p>
          </div>

          {/* Skills */}
          <div
            id="skills"
            className="bg-zinc-900/70 border border-white/10 rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold mb-5 text-purple-400">
              WHAT I DO
            </h2>

            <div className="space-y-5 text-gray-400">

              <div>
                <h3 className="text-white font-semibold mb-1">
                  Editing Video
                </h3>
                <p>
                  Membuat video cinematic dan aesthetic untuk media sosial.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-1">
                  Desain Konten
                </h3>
                <p>
                  Mendesain konten modern dan visual yang menarik.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-1">
                  Media Digital
                </h3>
                <p>
                  Mengembangkan kreativitas digital dan inovasi internet.
                </p>
              </div>

            </div>
          </div>

          {/* Social */}
          <div
            id="social"
            className="bg-zinc-900/70 border border-white/10 rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold mb-5 text-purple-400">
              SOCIAL MEDIA
            </h2>

            <div className="space-y-4 text-gray-400">

              <a
                href="https://www.facebook.com/share/17m25E5gLT/"
                target="_blank"
                className="block hover:text-purple-400 transition"
              >
                Facebook
              </a>

              <a
                href="https://www.instagram.com/rayenajikaronia"
                target="_blank"
                className="block hover:text-purple-400 transition"
              >
                Instagram
              </a>

              <a
                href="https://tiktok.com/@rayenajikaronia"
                target="_blank"
                className="block hover:text-purple-400 transition"
              >
                TikTok
              </a>

              <a
                href="https://www.youtube.com/@RayenajiKaronia"
                target="_blank"
                className="block hover:text-purple-400 transition"
              >
                YouTube
              </a>

              <a
                href="https://mobile.capcutshare.com/sv2/ZSxRUgT8S/"
                target="_blank"
                className="block hover:text-purple-400 transition"
              >
                CapCut
              </a>

            </div>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 py-10 border-t border-white/5">
        © 2026 Rayenaji Karonia — All Rights Reserved.
      </footer>

    </main>
  );
}