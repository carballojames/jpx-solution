import { createFileRoute } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Route = createFileRoute('/contact')({
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-surface-bright pt-32 pb-24 px-4 lg:px-8">
      <div className="max-w-[1080px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold font-display text-on-surface tracking-tight mb-4">Let's Talk</h1>
          <p className="text-xl text-on-surface-variant max-w-2xl mx-auto">
            Ready to streamline your operations? Drop us a line and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-border/50 flex gap-6 items-start shadow-sm">
              <div className="bg-primary-container text-primary p-4 rounded-2xl shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-on-surface">Email Us</h3>
                <p className="text-on-surface-variant">hello@jpxsolutions.com</p>
              </div>
            </div>
            
            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-border/50 flex gap-6 items-start shadow-sm">
              <div className="bg-secondary-container text-secondary p-4 rounded-2xl shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-on-surface">Call Us</h3>
                <p className="text-on-surface-variant">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-border/50 flex gap-6 items-start shadow-sm">
              <div className="bg-tertiary-container text-tertiary p-4 rounded-2xl shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-on-surface">Visit Us</h3>
                <p className="text-on-surface-variant">123 Innovation Drive<br/>Tech District, CA 94103</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container p-8 md:p-10 rounded-[3rem] border border-border/50 shadow-lg">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">Name</label>
                <input type="text" className="w-full bg-surface-container-lowest border border-border/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Jane Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">Email</label>
                <input type="email" className="w-full bg-surface-container-lowest border border-border/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" placeholder="jane@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">Message</label>
                <textarea rows={4} className="w-full bg-surface-container-lowest border border-border/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Tell us about your project..."></textarea>
              </div>
              <Button size="lg" className="w-full rounded-full h-14 text-[17px] mt-2">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
