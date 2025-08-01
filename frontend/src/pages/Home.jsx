import Hero from '@/components/Hero'
import React from 'react'
import RecentBlog from '@/components/RecentBlog'


const Home = () => {
  return (
    <div className='pt-20'>
      <Hero/>
      <RecentBlog/>
    </div>
  )
}

export default Home
