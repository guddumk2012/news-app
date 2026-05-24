import { useParams } from 'react-router-dom'
import NewsCard from '../components/NewsCard'
import Footer from '../components/Footer'

const CategoryPage = () => {

  const { category } = useParams()

  const news = [
    {
      image: 'https://picsum.photos/500/300?11',
      title: `${category} headline number one`,
      desc: 'Latest updates and breaking news from around the world.'
    },

    {
      image: 'https://picsum.photos/500/300?12',
      title: `${category} market updates today`,
      desc: 'Experts discuss trends and important developments.'
    },

    {
      image: 'https://picsum.photos/500/300?13',
      title: `${category} news making global impact`,
      desc: 'This story is gaining attention internationally.'
    },

    {
     image: 'https://picsum.photos/500/300?14',
      title: `${category} future innovations`,
      desc: 'Companies are investing heavily into next generation systems.'
    },

    {
      image: 'https://picsum.photos/500/300?15',
      title: `${category} trends changing rapidly`,
      desc: 'Experts are closely monitoring recent developments.'
    },

    {
      image: 'https://picsum.photos/500/300?16',
      title: `${category} updates around the world`,
      desc: 'Major organizations are responding to these events.'
    }
  ]

  return (
    <div className='bg-[#f5f5f5] dark:bg-gray-950 min-h-screen'>

      <div className='max-w-7xl mx-auto px-4 md:px-6 py-10'>

        <div className='mb-10'>

          <p className='text-red-500 font-semibold mb-3'>
            Trending Category
          </p>
          <h1 className='text-4xl md:text-5xl font-bold capitalize dark:text-white'>
            {category} News
          </h1>

        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>

          {news.map((item, index) => (
            <NewsCard
              key={index}
              image={item.image}
              title={item.title}
              desc={item.desc}
            />
          ))}
  </div>

      </div>

      <Footer />

    </div>
  )
}

export default CategoryPage