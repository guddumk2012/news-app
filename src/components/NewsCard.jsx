const NewsCard = ({ image, title, desc }) => {
  return (
    <div className='bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300'>

      <img
        src={image}
        alt='news'
        className='w-full h-64 object-cover'
      />

      <div className='p-5'>

        <p className='text-sm text-gray-500 mb-2'>
          BBC News • 10 hours ago
        </p>

        <h2 className='text-2xl font-bold leading-snug mb-3 dark:text-white'>
          {title}
        </h2>

        <p className='text-gray-600 dark:text-gray-300 text-sm leading-relaxed'>
          {desc}
        </p>

      </div>

    </div>
  )
}

export default NewsCard