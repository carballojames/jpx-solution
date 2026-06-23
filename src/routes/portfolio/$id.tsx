import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { projects } from './PortfolioData';


export const Route = createFileRoute('/portfolio/$id')({
  component: PortfolioDetailPage,
});

function PortfolioDetailPage() {
  const { id } = Route.useParams();
  // @ts-ignore - Ignore type error as we know the structure of projects
  const project: any = projects.find((p) => p.id === id);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!project) {
    return (
      <div className="min-h-screen bg-surface-bright pt-32 pb-24 px-4 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-on-surface mb-4">Project Not Found</h1>
          <Link to="/portfolio" className="text-primary hover:underline">Return to Portfolio</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-bright pt-32 pb-24 px-4 lg:px-8">
      <div className="max-w-[1070px] mx-auto">
        
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          {/* Hero & Description Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
             {/* Right: Description & Metadata */}
            <div className="flex flex-col justify-center">
              <h1 className={`text-4xl md:text-6xl  font-display tracking-tight mb-6 ${project.text}`}>{project.title}</h1>
              <p className="text-xl text-on-surface-variant mb-12 leading-relaxed">
                {project.desc}
              </p>
              
              {/* Gallery Section */}
              {project.images && project.images.length > 1 && (
                <div className="mt-8">
                  <h2 className="text-2xl font-display font-bold text-on-surface mb-6">Gallery</h2>
                  <div className="grid grid-cols-3 gap-4">
                    {project.images.map((img: string, idx: number) => (
                      <div 
                        key={idx} 
                        className={`cursor-pointer rounded-xl overflow-hidden shadow-sm border-2 transition-all hover:border-primary/50 ${selectedImageIndex === idx ? 'border-primary ring-2 ring-primary/20' : 'border-transparent'} ${project.color}`}
                        onClick={() => setSelectedImageIndex(idx)}
                      >
                        <img src={img} alt={`${project.title} screenshot ${idx + 1}`} className="w-full h-auto block" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
            {/* Left: Hero Image */}
            <div className={`w-full rounded-3xl flex items-center justify-center`}>
               {project.images && project.images.length > 0 ? (
                 <img src={project.images[selectedImageIndex]} alt={project.title} className="w-full h-auto block rounded-3xl shadow-lg" />
               ) : (
                 <div className="w-full aspect-[4/3] flex items-center justify-center relative rounded-3xl shadow-lg">
                   <div className="absolute inset-0 bg-black/5" />
                   <span className={`text-4xl md:text-6xl font-bold opacity-30 ${project.text} z-10 text-center px-4`}>{project.title}</span>
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
