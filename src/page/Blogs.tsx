import { useEffect, type FC } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import "../style/Blog.scss";
import { useAppDispatch, useAppSelector } from "@/redux/store/store";
import {
  setBlogPosts,
  setLoading,
  setSearchTerm,
  setActiveCategory,
} from "@/redux/blogSlice";
import { Seo } from "@/components/Seo";

const Blogs: FC = () => {
  const dispatch = useAppDispatch();
  const {
    posts: blogPosts,
    loading,
    searchTerm,
    activeCategory,
  } = useAppSelector((state) => state.blog);

  const categories = Array.from(
    new Set(blogPosts.map((post) => post.category))
  );

  const filteredPosts = blogPosts.filter((post) => {
    // If search term is empty and no category selected, show all posts
    if (searchTerm.trim() === "" && !activeCategory) {
      return true;
    }

    const matchesSearch =
      searchTerm.trim() === "" ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = !activeCategory || post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    const fetchBlogPosts = async () => {
      dispatch(setLoading(true));
      try {
        setTimeout(() => {
          const mockPosts = [
            {
              id: 1,
              title: "The Future of React in 2024",
              excerpt:
                "Exploring the latest trends and features coming to React",
              date: "May 15, 2024",
              category: "Frontend",
              image:
                "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/img-1.jpg",
            },
            {
              id: 2,
              title: "Mastering TypeScript for Enterprise Apps",
              excerpt:
                "Best practices for scaling TypeScript in large codebases",
              date: "June 2, 2024",
              category: "Backend",
              image:
                "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/img-2.jpg",
            },
            {
              id: 3,
              title: "AI in Education: What's Next?",
              excerpt: "How artificial intelligence is transforming learning",
              date: "June 10, 2024",
              category: "AI",
              image:
                "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/img-3.jpg",
            },
            {
              id: 4,
              title: "CSS Container Queries Revolution",
              excerpt: "Moving beyond media queries with modern CSS techniques",
              date: "June 18, 2024",
              category: "CSS",
              image:
                "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/img-4.jpg",
            },
          ];
          dispatch(setBlogPosts(mockPosts));
          dispatch(setLoading(false));
        }, 1500);
      } catch (error) {
        dispatch(setLoading(false));
        console.error("Error fetching blog posts:", error);
      }
    };

    fetchBlogPosts();
  }, [dispatch]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(e.target.value));
    if (e.target.value.trim() !== "" && activeCategory) {
      dispatch(setActiveCategory(null));
    }
  };

  const handleCategoryClick = (category: string | null) => {
    dispatch(setActiveCategory(category));
    if (category && searchTerm.trim() !== "") {
      dispatch(setSearchTerm(""));
    }
  };

  return (
    <>
      <Seo
        title="Blog & Insights"
        description="Stay updated with the latest trends, tutorials, and insights in technology and education from NanoAcodeMics."
        keywords="blog, articles, tech insights, education, nanoacodemics"
      />
      <main className="blogs-container">
        <div className="blogs-header">
          <h1>
            <span className="gradient-text">Latest</span> Insights
          </h1>
          <p>
            Stay updated with the latest trends, tutorials, and insights in
            technology and education.
          </p>

          <div className="search-container">
            <Input
              type="text"
              placeholder="Search blog posts..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>
        </div>
        <div className="category-filter">
          <button
            className={`category-button ${
              activeCategory === null ? "active" : ""
            }`}
            onClick={() => handleCategoryClick(null)}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              className={`category-button ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="posts-grid">
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="post-skeleton">
                <Skeleton className="skeleton-image" />
                <div className="skeleton-content">
                  <Skeleton className="skeleton-title" />
                  <Skeleton className="skeleton-excerpt" />
                  <div className="skeleton-meta">
                    <Skeleton className="skeleton-date" />
                    <Skeleton className="skeleton-category" />
                  </div>
                </div>
              </div>
            ))
          ) : filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <div key={post.id} className="blog-post">
                <img
                  src={post.image}
                  alt={post.title}
                  className="post-image"
                  loading="lazy"
                />
                <div className="post-content">
                  <h3>{post.title}</h3>
                  <p className="excerpt">{post.excerpt}</p>
                  <div className="post-meta">
                    <span className="date">{post.date}</span>
                    <span className="category">{post.category}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No blog posts found matching your search.</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Blogs;
