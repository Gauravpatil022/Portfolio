"use client";

import Image from "next/image";
import Link from "next/link";





export default function Home() {

  const blogs = [
    {
      id: 1,
      title: "Getting Started with AWS",
      desc: "Learn the basics of Amazon Web Services and how to set up your first project.Learn the basics of Amazon Web Services and how to set up your first project.",
      img: "/blog1.jpg", // put your image in /public/images
    },
    {
      id: 2,
      title: "Building Websites with Next.js",
      desc: "Discover the power of Next.js for building modern, fast, and SEO-friendly websites.Learn the basics of Amazon Web Services and how to set up your first project.",
      img: "/blog2.jpg",
    },
    {
      id: 3,
      title: "Understanding Cloud Computing",
      desc: "A beginner’s guide to cloud computing and its importance in today’s tech world.Learn the basics of Amazon Web Services and how to set up your first.",
      img: "/blog3.jpg",
    },
  ];


  return (
    <div className="Main_page">


      <div className="Blog-Caption">
      Your space for insightful blogs on IT services, AWS, cloud technologies, and web development, designed to help you learn, build, and stay ahead in the tech world.
      </div>

      <div className="Homeblog_card_section">
      <div className="Homeblog-grid">
        {blogs.map((blog) => (
          <div key={blog.id} className="Homeblog-card">
            <Image src={blog.img} alt={blog.title} width={500} height={300} className="Homeblog-img" />
            <div className="Homeblog-content">
              <h2 className="Homeblog-title">{blog.title}</h2>
              <p className="Homeblog-desc">{blog.desc}</p>
              <Link href={`/blogs/aws_polly`}>
                <button className="Homeblog-btn">Continue Reading →</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
