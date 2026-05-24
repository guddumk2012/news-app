import NewsCard from '../components/NewsCard'
import Footer from '../components/Footer'

const Home = () => {

  const latestNews = [
    {
      image: 'https://picsum.photos/500/300?1',
      title: 'F1 teams had big upgrades planned for Imola',
      desc: 'One of the many disruptions to the Emilia Romagna Grand Prix caused delays.'
    },

    {
      image: 'https://picsum.photos/500/300?2',
      title: 'Ukraine war updates and Russian claims',
      desc: 'Russian Defense Minister issued updates regarding casualties.'
    },

    {
      image: 'https://picsum.photos/500/300?3',
      title: 'Brutal killings show India biggest problems',
      desc: 'A young girl suffers a similar fate in another tragic case.'
    }
  ]

  return (
    <div className='bg-[#f5f5f5] dark:bg-gray-950 min-h-screen'>

      <div className='max-w-7xl mx-auto px-4 md:px-6 py-6'>
       <div className='bg-white dark:bg-gray-900 rounded-xl p-4 mb-6 shadow-sm'>

          <span className='text-red-500 font-semibold'>
            News Update:
          </span>

          <span className='ml-3 text-gray-700 dark:text-gray-300'>
            Ukrainian troops saw Russian soldiers swept away
          </span>

        </div>

        <div className='relative rounded-3xl overflow-hidden mb-14'>

          <img
            src='https://picsum.photos/1200/500'
            alt=''
            className='w-full h-[300px] md:h-[500px] object-cover'
          />

          <div className='absolute inset-0 bg-black/40 flex items-end'>

            <div className='p-6 md:p-10 text-white max-w-3xl'>

              <p className='mb-3 text-sm md:text-base'>
                World News • Featured Story
              </p>

              <h1 className='text-3xl md:text-6xl font-bold leading-tight mb-4'>
                AI is transforming the future of technology worldwide
                  </h1>

              <p className='text-sm md:text-lg text-gray-200'>
                Experts believe artificial intelligence will reshape industries faster than expected.
              </p>

            </div>

          </div>

        </div>

        <div className='mt-16'>

          <div className='flex items-center justify-between mb-8'>

            <h1 className='text-3xl md:text-4xl font-bold dark:text-white'>
              Latest News
            </h1>

            <button className='text-red-500 font-semibold'>
              See all →
            </button>

          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>

            {latestNews.map((news, index) => (
              <NewsCard
                key={index}
                image={news.image}
                title={news.title}
                desc={news.desc}
              />
            ))}

          </div>

        </div>

      </div>

      <Footer />

    </div>
  )
}

export default Home