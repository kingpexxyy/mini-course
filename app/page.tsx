import Image from "next/image";

  export default function Home() {
  const courses = [
    {
      category: "Beginner",
      title: "HTML & CSS Dasar",
      description:
        "Pelajari dasar HTML dan CSS untuk membuat website sederhana dari nol.",
      price: "$15",
      badgeColor: "bg-blue-100 text-blue-700",
    },
    {
      category: "Popular",
      title: "JavaScript Dasar",
      description:
        "Kenali JavaScript dan pelajari cara membuat website menjadi lebih interaktif.",
      price: "$25",
      badgeColor: "bg-yellow-100 text-yellow-700",
    },
    {
      category: "Intermediate",
      title: "React untuk Pemula",
      description:
        "Bangun aplikasi web modern menggunakan React dengan konsep yang mudah dipahami.",
      price: "$30",
      badgeColor: "bg-green-100 text-green-700",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold">MiniCourse</h1>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-blue-600">
              Home
            </a>
            <a href="#courses" className="hover:text-blue-600">
              Courses
            </a>
            <button className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700">
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-slate-100 px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold md:text-5xl">
            Belajar Skill Baru dengan Mudah
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Temukan kursus pilihan untuk meningkatkan kemampuanmu dan
            mempersiapkan masa depan.
          </p>

          <button className="mt-8 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
            Jelajahi Kursus
          </button>
        </div>
      </section>

      {/* Catalog */}
      <section id="courses" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold">Pilihan Kursus</h2>
          <p className="mt-2 text-gray-600">
            Pilih kursus yang sesuai dengan kebutuhanmu.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.title}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span
                className={`w-fit rounded-full px-3 py-1 text-sm font-medium ${course.badgeColor}`}
              >
                {course.category}
              </span>

              <h3 className="mt-4 text-xl font-bold">
                {course.title}
              </h3>

              <p className="mt-2 min-h-12 text-gray-600">
                {course.description}
              </p>

              <p className="mt-5 text-2xl font-bold text-blue-600">
                {course.price}
              </p>

              <button className="mt-6 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700">
                Beli / Ikuti
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}