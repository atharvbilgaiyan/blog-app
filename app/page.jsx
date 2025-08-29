//import Image from "next/image";
'use client';
import Typed from "typed.js";
import React, {useRef, useEffect} from 'react';

export default function Home() {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['Coding', 'Web Development', 'Software Engineering', 'Machine Learning', 'Cloud Computing', 'DevOps'],
      typeSpeed: 50,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  //
  return (
    <main className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Welcome to AtharvBlog <br/>
          <p className="text-2xl font-semibold">A <i>Free repository</i> for developers using <span className="underline" ref={el} /></p>

        </h1>
        <div className="mt-4">
          {/* Purchase Plans Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Purchase Plans
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Basic Plan */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
                <h3 className="text-xl font-semibold mb-2">Basic</h3>
                <p className="text-3xl font-bold mb-4">
                  $9<span className="text-base font-normal">/mo</span>
                </p>
                <ul className="mb-6 text-gray-600 dark:text-gray-300">
                  <li>✔️ 1 User</li>
                  <li>✔️ 5 Projects</li>
                  <li>✔️ Email Support</li>
                </ul>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                  Choose Basic
                </button>
              </div>
              {/* Pro Plan */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center border-2 border-blue-600">
                <h3 className="text-xl font-semibold mb-2">Pro</h3>
                <p className="text-3xl font-bold mb-4">
                  $29<span className="text-base font-normal">/mo</span>
                </p>
                <ul className="mb-6 text-gray-600 dark:text-gray-300">
                  <li>✔️ 5 Users</li>
                  <li>✔️ 50 Projects</li>
                  <li>✔️ Priority Support</li>
                </ul>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                  Choose Pro
                </button>
              </div>
              {/* Enterprise Plan */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
                <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
                <p className="text-3xl font-bold mb-4">
                  $99<span className="text-base font-normal">/mo</span>
                </p>
                <ul className="mb-6 text-gray-600 dark:text-gray-300">
                  <li>✔️ Unlimited Users</li>
                  <li>✔️ Unlimited Projects</li>
                  <li>✔️ 24/7 Support</li>
                </ul>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                  Contact Sales
                </button>
              </div>
            </div>
          </section>

          {/* Blog Posts Section */}
          <section className="py-16 mx-auto bg-gradient-to-br from-blue-50 via-white to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 z-0">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white py-4">
                Latest Blog Posts
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 ">
                {/* Blog Post 1 */}
                <div className="relative group bg-white dark:bg-gradient-to-br dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-xl p-8 overflow-hidden transition-transform transform hover:-translate-y-2 hover:shadow-2xl ">
                  <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-tr from-blue-200 via-purple-200 to-pink-200 dark:from-blue-900 dark:via-purple-900 dark:to-pink-900 rounded-full opacity-30 group-hover:scale-110 transition-transform duration-300"></div>
                  <img
                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
                    alt="Choosing the right plan"
                    className="w-full h-40 object-cover rounded-2xl mb-5"
                  />
                  <h3 className="text-2xl font-bold mb-3 text-blue-700 dark:text-blue-300 group-hover:underline transition-all">
                    How to Choose the Right Plan for Your Business
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    Discover the key factors to consider when selecting a
                    purchase plan that fits your team's needs and budget.
                  </p>
                  <a
                    href="#"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition rounded-3xl"
                  >
                    Read More
                  </a>
                </div>
                {/* Blog Post 2 */}
                <div className="relative group bg-white dark:bg-gradient-to-br dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-xl p-8 overflow-hidden transition-transform transform hover:-translate-y-2 hover:shadow-2xl">
                  <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-tr from-purple-200 via-pink-200 to-blue-200 dark:from-purple-900 dark:via-pink-900 dark:to-blue-900 rounded-full opacity-30 group-hover:scale-110 transition-transform duration-300"></div>
                  <img
                    src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80"
                    alt="Maximizing productivity"
                    className="w-full h-40 object-cover rounded-2xl mb-5"
                  />
                  <h3 className="text-2xl font-bold mb-3 text-purple-700 dark:text-purple-300 group-hover:underline transition-all">
                    Maximizing Productivity with Our Platform
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    Learn tips and tricks to get the most out of our platform
                    and boost your team's productivity.
                  </p>
                  <a
                    href="#"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition rounded-3xl"
                  >
                    Read More
                  </a>
                </div>
                {/* Blog Post 3 */}
                <div className="relative group bg-white dark:bg-gradient-to-br dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-xl p-8 overflow-hidden transition-transform transform hover:-translate-y-2 hover:shadow-2xl">
                  <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-tr from-pink-200 via-blue-200 to-purple-200 dark:from-pink-900 dark:via-blue-900 dark:to-purple-900 rounded-full opacity-30 group-hover:scale-110 transition-transform duration-300"></div>
                  <img
                    src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80"
                    alt="Customer success stories"
                    className="w-full h-40 object-cover rounded-2xl mb-5"
                  />
                  <h3 className="text-2xl font-bold mb-3 text-pink-700 dark:text-pink-300 group-hover:underline transition-all">
                    Customer Success Stories
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    See how businesses like yours have achieved success using
                    our solutions.
                  </p>
                  <a
                    href="#"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition rounded-3xl"
                  >
                    Read More
                  </a>
                </div>
                {/* Blog Post 4 */}
                <div className="relative group bg-white dark:bg-gradient-to-br dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-xl p-8 overflow-hidden transition-transform transform hover:-translate-y-2 hover:shadow-2xl">
                  <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-tr from-blue-200 via-pink-200 to-purple-200 dark:from-blue-900 dark:via-pink-900 dark:to-purple-900 rounded-full opacity-30 group-hover:scale-110 transition-transform duration-300"></div>
                  <img
                    src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
                    alt="Upcoming features"
                    className="w-full h-40 object-cover rounded-2xl mb-5"
                  />
                  <h3 className="text-2xl font-bold mb-3 text-blue-700 dark:text-blue-300 group-hover:underline transition-all">
                    Upcoming Features in 2024
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    Get a sneak peek at the exciting new features we're rolling
                    out this year.
                  </p>
                  <a
                    href="#"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition rounded-3xl"
                  >
                    Read More
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
