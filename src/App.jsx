import React, { useState, useEffect } from 'react';
import { BookOpen, User, Github, Calendar, Tag, ArrowRight, PenTool, Anchor, MapPin } from 'lucide-react';

// 模拟博客数据 - 实际部署时你可以将其分离为独立的 JSON 文件或连接 CMS
const INITIAL_POSTS = [
  {
    id: 1,
    title: "重返故土与缔造新乡土",
    date: "2025-11-05",
    category: "随笔",
    excerpt: "我并非一个寻求旧乡土接纳的“外人”，而是一个“重返故土”并“缔造新乡土”的第一代定居者。化解焦虑的唯一路径是现代硬实力的积累。",
    content: `
      <p>深感于自身正处于“乡土”与“现代”的夹缝中，体验着一种“眩晕感”。</p>
      <p>一方面向往宁海的“乡土”归属（14年的生活经历、深沉的爱），一方面又以“现代”的方式（迁徙、求学、工作）去追求它，导致了“身份错配”的焦虑。</p>
      <p>在不断的自我对话中，我确认了自己的核心定位：我不是一个寻求旧乡土接纳的“外人”，而是一个“重返故土”（欧姓源于江浙）并“缔造新乡土”的“第一代定居者”（始祖）。</p>
      <p>我明白了化解焦虑的唯一路径是“现代硬实力”（硕士学历、体面工作）的积累，而非“乡土面子”（长辈看法）的乞求。这是一场长征，用“里子”（真实的实力与深爱）去碾压“面子”（虚的偏见与标签），最终实现扎根宁海、传承接代的“天命”。</p>
    `
  },
  {
    id: 2,
    title: "从正楷中习得的定力",
    date: "2025-10-19",
    category: "书法与艺术",
    excerpt: "曾想练习行楷的飘逸，最终选择了正楷的端庄。这不仅仅是练字，更是为了锻炼毅力、洞察结构。",
    content: `
      <p>小学四年级时曾临过行楷字帖，原本打算继续练习行楷，但综合考虑后选择了正楷。</p>
      <p>选择正楷，是为了锻炼毅力、提高读字帖能力、掌握笔法、加强对字结构的洞察。坚持练习几个月后，握笔姿势得以纠正，心境也随之沉稳。</p>
      <p>书法与机械工程看似无关，实则相通。机械讲究结构的严谨与力的平衡，正楷亦然。每一笔的起承转合，都需要极高的控制力，这与“内顺外王”的人生理念不谋而合。</p>
    `
  },
  {
    id: 3,
    title: "给青年诗人的信与我的孤独",
    date: "2025-06-01",
    category: "阅读笔记",
    excerpt: "读完里尔克的《给青年诗人的信》，关于孤独、职业选择与写作的探讨，让我深受触动。",
    content: `
      <p>在这个儿童节读完了《给青年诗人的信》。里尔克关于孤独的论述，仿佛是对我当下处境的精准素描。</p>
      <p>年初开始减少社交媒体的使用，孤独感随之加剧，但这种孤独并非空虚，而是一种通过创造力填充的空间。正如李一冰先生在极端孤独中写就《苏东坡新传》，我也应在孤独中找到力量。</p>
      <p>我要学会“驾驭”活力，而非被其左右。将“倾倒”式的分享转变为“邀请”式的分享。</p>
    `
  }
];

// 侧边栏组件
const Sidebar = ({ onCategoryClick }) => (
  <div className="space-y-8">
    {/* Profile Widget */}
    <div className="bg-stone-50 p-6 border border-stone-200 rounded-sm shadow-sm">
      <div className="flex flex-col items-center text-center">
        <div className="w-24 h-24 bg-stone-200 rounded-full flex items-center justify-center mb-4 overflow-hidden">
           {/* Placeholder for Avatar */}
           <User className="w-12 h-12 text-stone-400" />
        </div>
        <h3 className="font-serif text-xl font-bold text-stone-800">欧小军</h3>
        <p className="text-sm text-stone-500 mt-1 font-serif italic">Ou Xiaojun</p>
        <div className="mt-4 text-stone-600 text-sm leading-relaxed font-light">
          <p>机械工程在读 | 书法研习者</p>
          <p className="mt-2">“内顺外王”</p>
          <p className="mt-2 text-xs">寻找乡土与现代的平衡点</p>
        </div>
        <div className="flex gap-4 mt-6">
          <a href="https://github.com/你的用户名" target="_blank" rel="noreferrer" className="text-stone-500 hover:text-black transition-colors">
            <Github size={20} />
          </a>
          <a href="#" className="text-stone-500 hover:text-blue-800 transition-colors">
            <MapPin size={20} />
          </a>
        </div>
      </div>
    </div>

    {/* Categories Widget */}
    <div className="p-2">
      <h3 className="font-serif text-lg font-bold text-stone-800 border-b border-stone-300 pb-2 mb-4">
        分类
      </h3>
      <ul className="space-y-2">
        {['全部', '随笔', '机械工程', '书法与艺术', '阅读笔记', '物理学'].map((cat) => (
          <li key={cat}>
            <button 
              onClick={() => onCategoryClick(cat)}
              className="text-stone-600 hover:text-blue-800 hover:pl-2 transition-all duration-300 flex items-center text-sm group"
            >
              <ArrowRight size={12} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </div>
    
     {/* Quote Widget */}
    <div className="bg-stone-800 text-stone-200 p-6 rounded-sm">
      <h3 className="font-serif text-lg font-bold mb-3 text-white">座右铭</h3>
      <p className="font-serif italic text-sm leading-relaxed opacity-90">
        “此心安处即吾邦。”
      </p>
       <p className="font-serif italic text-sm leading-relaxed mt-4 opacity-90">
        “自信洒脱，不畏孤独。”
      </p>
    </div>
  </div>
);

export default function App() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [activeCategory, setActiveCategory] = useState('全部');
  const [selectedPost, setSelectedPost] = useState(null);

  // Filter posts based on category
  useEffect(() => {
    if (activeCategory === '全部') {
      setPosts(INITIAL_POSTS);
    } else {
      setPosts(INITIAL_POSTS.filter(post => post.category === activeCategory));
    }
    setSelectedPost(null); // Return to list view on filter change
  }, [activeCategory]);

  const handlePostClick = (post) => {
    setSelectedPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-stone-800 font-sans selection:bg-stone-200">
      
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-stone-200 sticky top-0 z-50 shadow-sm bg-opacity-95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button onClick={() => {setSelectedPost(null); setActiveCategory('全部')}} className="flex items-center group">
                <Anchor className="h-6 w-6 text-stone-600 group-hover:text-stone-900 transition-colors" />
                <span className="ml-3 text-xl font-serif font-bold tracking-tight text-stone-900 group-hover:text-black">
                  欧小军的思维空间
                </span>
              </button>
            </div>
            <div className="flex items-center space-x-8 text-sm font-medium text-stone-500 hidden sm:flex">
              <button onClick={() => {setSelectedPost(null); setActiveCategory('全部')}} className="hover:text-stone-900 transition-colors">首页</button>
              <a href="#" className="hover:text-stone-900 transition-colors">关于我</a>
              <a href="#" className="hover:text-stone-900 transition-colors">归档</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Layout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Content Area */}
          <main className="lg:col-span-8">
            
            {/* Single Post View */}
            {selectedPost ? (
              <article className="bg-white p-8 sm:p-12 shadow-sm border border-stone-100 animate-in fade-in duration-500">
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="text-sm text-stone-500 hover:text-blue-800 mb-6 flex items-center"
                >
                  &larr; 返回列表
                </button>
                <header className="mb-8 border-b border-stone-100 pb-8">
                  <div className="flex items-center gap-4 text-xs text-stone-500 mb-4 uppercase tracking-wider font-medium">
                    <span className="flex items-center"><Calendar size={14} className="mr-1"/> {selectedPost.date}</span>
                    <span className="flex items-center text-blue-800"><Tag size={14} className="mr-1"/> {selectedPost.category}</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 leading-tight mb-6">
                    {selectedPost.title}
                  </h1>
                </header>
                <div 
                  className="prose prose-stone prose-lg max-w-none font-serif text-stone-700 leading-loose"
                  dangerouslySetInnerHTML={{ __html: selectedPost.content }}
                />
                <div className="mt-12 pt-8 border-t border-stone-100">
                   <p className="text-stone-400 text-sm italic text-center">—— 完 ——</p>
                </div>
              </article>
            ) : (
              /* Post List View */
              <div className="space-y-12">
                {activeCategory !== '全部' && (
                  <div className="mb-6 text-stone-500 flex items-center">
                    <Tag size={16} className="mr-2" />
                    <span>正在查看: <strong className="text-stone-900">{activeCategory}</strong></span>
                  </div>
                )}
                
                {posts.map((post) => (
                  <article key={post.id} className="group bg-white border border-stone-100 p-8 shadow-sm hover:shadow-md transition-all duration-300">
                    <header className="mb-4">
                      <div className="flex items-center gap-3 text-xs text-stone-400 mb-3 font-medium uppercase tracking-wide">
                         <span>{post.date}</span>
                         <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
                         <span className="text-blue-800/80">{post.category}</span>
                      </div>
                      <h2 className="text-2xl font-serif font-bold text-stone-800 group-hover:text-blue-900 transition-colors cursor-pointer" onClick={() => handlePostClick(post)}>
                        {post.title}
                      </h2>
                    </header>
                    <p className="text-stone-600 font-serif leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <button 
                      onClick={() => handlePostClick(post)}
                      className="inline-flex items-center text-sm font-bold text-stone-400 group-hover:text-stone-800 transition-colors border-b-2 border-transparent group-hover:border-stone-800 pb-0.5"
                    >
                      阅读全文 <ArrowRight size={16} className="ml-1" />
                    </button>
                  </article>
                ))}

                {posts.length === 0 && (
                   <div className="text-center py-20 text-stone-400 bg-stone-50 rounded border border-dashed border-stone-200">
                     <PenTool className="mx-auto mb-4 opacity-50" />
                     <p>该分类下暂无文章</p>
                   </div>
                )}
              </div>
            )}
          </main>

          {/* Right Column: Sidebar */}
          <aside className="lg:col-span-4 space-y-8 lg:pl-8 lg:border-l lg:border-stone-200">
            <Sidebar onCategoryClick={setActiveCategory} />
            
            {/* Additional Links / Friends */}
            <div className="p-2 mt-8">
               <h3 className="font-serif text-lg font-bold text-stone-800 border-b border-stone-300 pb-2 mb-4">
                链接
              </h3>
              <ul className="text-sm text-stone-600 space-y-2">
                <li><a href="#" className="hover:text-blue-800 hover:underline">浙江大学机械工程学院</a></li>
                <li><a href="#" className="hover:text-blue-800 hover:underline">Github / OuXiaojun</a></li>
              </ul>
            </div>
          </aside>

        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-stone-200 mt-12 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-stone-500 text-sm font-serif">
          <p>&copy; {new Date().getFullYear()} 欧小军. All rights reserved.</p>
          <p className="mt-2 text-xs text-stone-400">Build with React & Tailwind | Designed for Simplicity</p>
        </div>
      </footer>
    </div>
  );
}