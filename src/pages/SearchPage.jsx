import { useParams } from 'react-router-dom'
import NewsCard from '../components/NewsCard'

const SearchPage = () => {

  const { query } = useParams()

  const searchNews = [

    {
      image: 'https://picsum.photos/500/300?21',
      title: `${query} latest developments`,
      desc: 'Breaking updates related to your searched topic.'
    },

    {
      image: 'https://picsum.photos/500/300?22',
      title: `${query} experts share insights`,
      desc: 'Industry experts discuss the future implications.'
    },

    {
      image: 'https://picsum.photos/500/300?23',
      title: `${query} news trending globally`,
      desc: 'Millions of users are discussing this topic online.'
    }

  ]

  return (

    <div className='bg-[#f5f5f5] dark:bg-gray-950 min-h-screen'>

      <div className='max-w-7xl mx-auto px-4 md:px-6 py-10'>

        <h1 className='text-4xl md:text-5xl font-bold mb-10 dark:text-white'>
          Search Results for: {query}
        </h1>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>

          {searchNews.map((item, index) => (

            <NewsCard
              key={index}
              image={item.image}
              title={item.title}
              desc={item.desc}
            />

          ))}

        </div>

      </div>

    </div>

  )
}

export default SearchPage