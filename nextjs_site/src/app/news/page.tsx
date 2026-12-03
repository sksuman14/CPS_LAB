import fs from 'fs';
import path from 'path';
import NewsClient from './NewsClient';

export default function NewsPage() {
  const imagesDir = path.join(process.cwd(), 'public', 'assets', 'images');
  let files: string[] = [];
  
  try {
    files = fs.readdirSync(imagesDir);
  } catch (error) {
    console.error("Error reading images directory:", error);
  }
  
  // Filter for news images
  const newsFiles = files.filter(f => f.toLowerCase().includes('news') && f.toLowerCase().match(/\.(jpg|jpeg|png|webp|gif)$/));
  
  const newsItems = newsFiles.map(file => {
    let title = file.replace(/\.[^/.]+$/, "");
    let description = "";
    
    // Explicitly set titles based on filename
    if (file.toLowerCase() === 'news.jpg' || file.toLowerCase() === 'news.jpeg' || file.toLowerCase() === 'news.png' || 
        file.toLowerCase() === 'news1.jpg' || file.toLowerCase() === 'news1.jpeg' || file.toLowerCase() === 'news1.png') {
      title = "Model Institute of Engineering and Technology, Jammu";
      description = "Inauguration of the first Cyber-Physical Systems Lab at Model Institute of Engineering and Technology (MIET), Jammu.";
    } 
    else if (file.toLowerCase().includes('acronews')) {
      title = "Acropolis Institute of Technology and Research, Indore";
      description = "Inauguration of the first Cyber-Physical Systems Lab at Acropolis Institute of Technology and Research, Indore";
    } 
    else if (file.toLowerCase().includes('mysore') || file.toLowerCase().includes('mysuru')) {
      title = "Vidyavardhaka College of Engineering (VVCE), Mysuru";
      description = "Media coverage highlighting the establishment of IIT Ropar's 35th AWaDH Cyber-Physical Systems (CPS) Lab (first in Karnataka) and Train the Trainer / Student Training programmes at Vidyavardhaka College of Engineering (VVCE), Mysuru.";
    }
    else if (file.toLowerCase().includes('news2') || file.match(/news([2-9]|[1-9]\d+)\./i)) {
      title = "Ambala College of Engineering and Applied Research";
      description = "Media coverage highlighting the inauguration of the 19th Cyber-Physical Systems (CPS) Lab at Ambala College of Engineering and Applied Research.";
    } else {
      title = title.replace(/_/g, " ").trim();
      title = title.replace(/([a-z])([A-Z])/g, '$1 $2');
      title = title.replace(/([a-zA-Z])(\d+)/g, '$1 $2'); // Add space before numbers
      description = "Latest updates and events from CPS LAB.";
    }
    
    return {
      src: `/assets/images/${file}`,
      title,
      description,
      fileName: file
    };
  });

  return (
    <div className="min-h-screen bg-surface text-on-surface pt-32 pb-24 relative z-30 overflow-hidden">
      {/* Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[120px] opacity-20"></div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-8 lg:px-12 relative z-30">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-primary"></div>
            <span className="text-primary font-mono text-sm uppercase tracking-widest font-bold flex items-center gap-2">
              <span className="material-symbols-outlined">newspaper</span> News & Events
            </span>
            <div className="w-10 h-[2px] bg-primary"></div>
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
            Latest <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">News</span>
          </h1>
          <p className="font-body text-base text-on-surface-variant max-w-2xl">
            Stay up to date with the latest news, events, and announcements from CPS LAB.
          </p>
        </div>

        <NewsClient items={newsItems} />
      </div>
    </div>
  );
}
