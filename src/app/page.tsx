export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <section className="py-16 px-4 md:py-20 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Welcome to {''}<span className="text-primary-600">Restaurant Name</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Experience culinary excellence in a premium setting
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="#menu"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-md hover:bg-primary-700 transition-colors"
            >
              View Menu
            </a>
            <a
              href="#reservations"
              className="inline-flex items-center px-6 py-3 border border-primary-600 text-primary-600 font-medium rounded-md hover:bg-primary-50 transition-colors"
            >
              Make Reservation
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}