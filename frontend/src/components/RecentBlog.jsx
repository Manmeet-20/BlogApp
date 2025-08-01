import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import BlogCard from './BlogCard';
import BlogCardList from './BlogCardList';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useNavigate } from 'react-router-dom';
import { setBlog } from '@/redux/blogSlice';
import axios from 'axios';

const tags = [
    {
        category: "Web Development"
    },
    {
        category: "AI/ML"
    },
    {
        category: "Digital Marketing"
    },
    {
        category: "DevOps"
    },
    {
        category: "General"
    },
    {
        category: "Blogging"
    }
]



const RecentBlog = () => {
    const { blog } = useSelector(store => store.blog)
    const [category, setCategory] = useState("")
    const navigate = useNavigate()
    const dispatch = useDispatch()
    console.log(blog);

    useEffect(() => {
        const getAllPublishedBlogs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_WEB_URL}/api/v1/blog/get-published-blogs`, { withCredentials: true })
                if (res.data.success) {
                    dispatch(setBlog(res.data.blogs))
                }
            } catch (error) {
                console.log(error);

            }
        }
        getAllPublishedBlogs()
    }, [])

    return (
        <div className='mb-20 dark:bg-slate-900 pb-10'>
            <div className='max-w-6xl mx-auto  flex flex-col space-y-4 items-center'>
                <h1 className='text-4xl font-bold pt-10 '>Recent Blogs</h1>
                <hr className=' w-24 text-center border-2 border-red-500 rounded-full' />
            </div>
            <div className='max-w-7xl mx-auto flex gap-6'>
                <div>
                    <div className='mt-10 px-4 md:px-0'>
                        {
                            blog?.slice(0, 4)?.map((blog, index) => {
                                return <BlogCardList key={index} blog={blog} />
                            })
                        }
                    </div>

                </div>
                <div className='bg-white hidden md:block dark:bg-slate-700 w-[350px] p-5 rounded-2xl mt-10'>
                    <h1 className='text-2xl font-semibold'>Popular categories</h1>
                    <div className='my-5 flex flex-wrap gap-3'>
                        {
                            tags.map((item, index) => {
                                return <Badge onClick={() => navigate(`/search?q=${item.category}`)} key={index} className="cursor-pointer">{item.category}</Badge>
                            })
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RecentBlog
