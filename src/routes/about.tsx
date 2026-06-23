import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/about')({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-surface-bright pt-32 pb-24 px-4 lg:px-8">
      <div className="max-w-[1080px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h1 className="text-5xl md:text-6xl font-bold font-display text-on-surface tracking-tight mb-8 text-center">About Us</h1>
        
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="aspect-square rounded-[3rem] bg-surface-container overflow-hidden">
             <div className="w-full h-full bg-gradient-to-br from-primary-container to-tertiary-container opacity-50"></div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-on-surface font-display">Engineering better businesses.</h2>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              We started with a simple belief: most businesses spend too much time managing their operations instead of growing their actual business. We are a team of system architects and workflow engineers dedicated to eliminating friction.
            </p>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              By leveraging cutting-edge automation, custom software, and intuitive dashboards, we transform how companies operate from the inside out.
            </p>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-on-surface font-display mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface-container-low p-8 rounded-3xl border border-border/50">
              <h3 className="text-xl font-bold text-primary mb-3">Simplicity</h3>
              <p className="text-on-surface-variant">Complex problems deserve elegant, intuitive solutions that anyone can use.</p>
            </div>
            <div className="bg-surface-container-low p-8 rounded-3xl border border-border/50">
              <h3 className="text-xl font-bold text-secondary mb-3">Efficiency</h3>
              <p className="text-on-surface-variant">We build systems that give you your time back, automating the mundane.</p>
            </div>
            <div className="bg-surface-container-low p-8 rounded-3xl border border-border/50">
              <h3 className="text-xl font-bold text-tertiary mb-3">Clarity</h3>
              <p className="text-on-surface-variant">Data should tell a story. We create dashboards that provide instant, actionable insights.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
