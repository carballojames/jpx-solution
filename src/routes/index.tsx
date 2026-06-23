import { createFileRoute, Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Cpu, Workflow, LayoutDashboard, ArrowRight, CheckCircle2 } from 'lucide-react';
import { projects } from './portfolio/PortfolioData';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
export const Route = createFileRoute('/')({ component: Home });

function Home() {
  return (
    <div className="min-h-screen bg-surface-bright text-foreground overflow-hidden">
      
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--color-primary-container)_0%,_transparent_50%)] opacity-40"></div>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,_var(--color-secondary-container)_0%,_transparent_50%)] opacity-30"></div>
        
        <div className="max-w-[1080px] mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-display text-on-surface leading-[1.1]">
            Supercharge Your Business <br className="hidden md:block" />
            <span className="text-primary">With Custom Systems.</span>
          </h1>
          <p className="text-xl md:text-2xl text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
            We audit, design, and automate your workflows so you can focus on scaling your business.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button size="lg" className="rounded-full w-full sm:w-auto h-14 px-8 text-[17px] group" asChild>
              <Link to="/contact">
                <span className="text-white">Let's Talk</span>
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full w-full sm:w-auto h-14 px-8 text-[17px] text-on-surface hover:bg-surface-container">
              Explore Services
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Core Services Grid */}
      <section className="py-24 px-4 lg:px-8 bg-surface-bright">
        <div className="max-w-[1080px] mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-display text-on-surface">The Foundation of Growth</h2>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">Three pillars to build a frictionless operation.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-surface-container-low rounded-3xl p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border border-border/50">
              <div className="h-14 w-14 rounded-2xl bg-primary-container text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Cpu size={28} />
              </div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight">Systems</h3>
              <p className="text-on-surface-variant leading-relaxed">
                End-to-end operational architectures designed perfectly around your team's specific requirements.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="group bg-surface-container-low rounded-3xl p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border border-border/50">
              <div className="h-14 w-14 rounded-2xl bg-tertiary-container text-tertiary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Workflow size={28} />
              </div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight">Workflows</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Automated pipelines that eliminate manual data entry, reduce errors, and give you time back.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="group bg-surface-container-low rounded-3xl p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border border-border/50">
              <div className="h-14 w-14 rounded-2xl bg-secondary-container text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <LayoutDashboard size={28} />
              </div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight">Dashboards</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Real-time, actionable insights visualized beautifully so you never fly blind again.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Projects Carousel */}
      <section className="py-24 px-4 lg:px-8">
        <div className="max-w-[1080px] mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-display text-on-surface">Featured Projects</h2>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">A selection of systems and workflows we've engineered for our clients.</p>
          </div>
          
          <div className="px-12">
            <Carousel className="w-full" opts={{ align: "start", loop: true }}>
              <CarouselContent className="-ml-4">
                {projects.map((project) => (
                  <CarouselItem key={project.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <Link
                      to="/portfolio/$id"
                      params={{ id: project.id }}
                      className="group flex flex-col h-full rounded-3xl bg-surface-container-lowest border border-border/50 overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                    >
                      <div className={`aspect-video w-full shrink-0 ${project.color} flex items-center justify-center relative overflow-hidden`}>
                        {project.images && project.images.length > 0 ? (
                          <img src={project.images[0]} alt={project.title} className="absolute inset-0 w-fit h-fit object-cover" />
                        ) : null}
                      </div>
                      <div className="p-8 grow flex flex-col bg-surface-container-lowest">
                        <h3 className={`text-xl font-semibold mb-2 ${project.text}`}>{project.title}</h3>
                        <p className="text-on-surface-variant line-clamp-3">{project.desc}</p>
                      </div>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" className="rounded-full px-8 text-primary border-primary hover:bg-primary-container" asChild>
              <Link to="/portfolio">View All Projects <ArrowRight className="ml-2 h-4 w-4 inline" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Final CTA */}
      <section className="py-24 px-4 lg:px-8 mb-12">
        <div className="max-w-[1080px] mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-primary-container)_0%,_transparent_40%)] opacity-20"></div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight font-display text-on-primary mb-6 relative z-10">
            Ready to scale your operations?
          </h2>
          <p className="text-xl text-primary-container max-w-2xl mx-auto mb-10 relative z-10">
            Join the businesses that have reclaimed thousands of hours and unlocked their true growth potential.
          </p>
          <Button size="lg" className="rounded-full h-14 px-10 text-[17px] bg-on-primary text-primary hover:bg-primary-container relative z-10 font-semibold shadow-lg hover:-translate-y-1 transition-all" asChild>
            <Link to="/contact">Get Your Free Audit</Link>
          </Button>
        </div>
      </section>

    </div>
  );
}
