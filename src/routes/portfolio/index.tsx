import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';

import { projects } from './PortfolioData';

export const Route = createFileRoute('/portfolio/')({
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <div className="min-h-screen bg-surface-bright pt-32 pb-24 px-4 lg:px-8">
      <div className="max-w-[1080px] mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl md:text-6xl font-bold font-display text-on-surface tracking-tight mb-4">Our Work</h1>
          <p className="text-xl text-on-surface-variant max-w-2xl mx-auto">
            A selection of systems and workflows we've engineered for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <Link
              key={project.id}
              to="/portfolio/$id"
              params={{ id: project.id }}
              className="group block rounded-3xl bg-surface-container-lowest border border-border/50 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 animate-in fade-in zoom-in-95"
              style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
            >
              <div className={`aspect-video w-full ${project.color} flex items-center justify-center relative overflow-hidden`}>
                {(project as any).images && (project as any).images.length > 0 ? (
                  <img src={(project as any).images[0]} alt={project.title} className="absolute inset-0 w-full h-fit object-cover" />
                ) : null}
                <div className="absolute inset-0 bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white rounded-full p-3 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <ArrowUpRight className="text-primary" />
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className={`text-xl font-semibold mb-2 ${project.text}`}>{project.title}</h3>
                <p className="text-on-surface-variant">{project.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
