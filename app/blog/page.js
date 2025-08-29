// app/blog/page.jsx (or pages/blog.js for older Next.js versions)
import { buttonVariants } from "@/components/ui/button"
import Link from "next/link";
import fs from 'fs';
import matter from "gray-matter"

const dirContent = fs.readdirSync("content", "utf-8")
const blogs = dirContent.map(file=>{
  const fileContent = fs.readFileSync(`content/${file}`, "utf-8")
  const {data} = matter(fileContent)
  return data;
})

// const blogs = [
//   {
//     title: 'Understanding React Server Components',
//     description: 'A deep dive into React Server Components and how they change the way we build web apps.',
//     slug: 'react-server-components',
//     date: '2024-05-20',
//     author: 'Jane Doe',
//     image: 'https://images.pexels.com/photos/4709285/pexels-photo-4709285.jpeg',
//   },
//   {
//     title: 'Next.js 14: What’s New?',
//     description: 'Explore the latest features and improvements in Next.js 14.',
//     slug: 'nextjs-14-whats-new',
//     date: '2024-06-01',
//     author: 'John Smith',
//     image: 'https://images.pexels.com/photos/33607952/pexels-photo-33607952.png',
//   },
//   {
//     title: 'Tailwind CSS Tips & Tricks',
//     description: 'Level up your Tailwind CSS workflow with these practical tips.',
//     slug: 'tailwind-css-tips',
//     date: '2024-04-15',
//     author: 'Alex Lee',
//     image: 'https://images.pexels.com/photos/5475750/pexels-photo-5475750.jpeg',
//   },
//   // Add more blogs as needed
// ];

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-extrabold mb-10 text-center">Our Blog</h1>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <div
            key={blog.slug}
            className="rounded-xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl transition-shadow duration-300 dark:bg-gray-800"
          >
            <img src={blog.image} alt={blog.title} className="object-cover w-full h-56" />

            <div className="p-6 flex flex-col flex-1">
              <h2 className="text-2xl font-semibold mb-2">{blog.title}</h2>
              <p className="mb-4 flex-1">{blog.description}</p>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>By {blog.author}</span>
                <span>{new Date(blog.date).toLocaleDateString()}</span>
              </div>
              
              <Link href={`/blogpost/${blog.slug}`} className={buttonVariants({variant: "outline"})}>
                Read more
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}