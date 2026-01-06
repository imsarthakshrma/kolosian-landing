import React from 'react';
import { ExternalLink } from 'lucide-react';
import './Blog.css';

const Blog = () => {
  const blogPosts = [
    {
      title: 'The Ghost Town in the Machine: Why I Redesigned the Way AI Thinks',
      date: 'January 2025',
      url: 'https://medium.com/@imsarthakshrma/the-ghost-town-in-the-machine-why-i-redesigned-the-way-ai-thinks-35aab012dec1',
      description: 'Exploring the architectural foundations of multi-stream neural networks and the implications for interpretability.'
    }
  ];

  return (
    <section className="section blog-section">
      <h2 className="section-title">Writing</h2>
      
      <div className="blog-list">
        {blogPosts.map((post, index) => (
          <a 
            key={index} 
            href={post.url} 
            className="blog-item"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="blog-content">
              <div className="blog-meta">
                <span className="blog-date">{post.date}</span>
              </div>
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-description">{post.description}</p>
            </div>
            <ExternalLink className="blog-icon" size={20} strokeWidth={1.5} />
          </a>
        ))}
      </div>
    </section>
  );
};

export default Blog;