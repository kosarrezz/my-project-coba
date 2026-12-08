const NewsDescription = ({ news }) => {
  return (
    <section dir="rtl" className="space-y-5 text-right">
      <header>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          {news?.title}
        </h2>

        {news?.miniDescribe && (
          <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-neutral-400">
            {news.miniDescribe}
          </p>
        )}
      </header>

      <div>
        <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
          توضیحات
        </h3>

        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8">
          <p className="whitespace-pre-line text-sm leading-8 text-gray-600 dark:text-neutral-300">
            {news?.describe}
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsDescription;
