import { Mail, Linkedin, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Navbar, Footer, PageHero, FadeIn } from '@/components/layout';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  organisation: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  enquiry_type: z.string().min(1, 'Please select a type of enquiry'),
  message: z.string().min(20, 'Please provide a little more detail (at least 20 characters)'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const ENQUIRY_TYPES = [
  'Research and evaluation',
  'Sport, inclusion and policy',
  'Wellbeing in sport',
  'Workplace wellbeing',
  'Fencing performance and development',
  'Speaking or workshop',
  'Advisory work',
  'Other',
];

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      organisation: '',
      email: '',
      enquiry_type: '',
      message: '',
    },
  });

  async function onSubmit(values: ContactFormValues) {
    try {
      const body = new URLSearchParams({
        name: values.name,
        organisation: values.organisation ?? '',
        email: values.email,
        enquiry_type: values.enquiry_type,
        message: values.message,
      });
      const res = await fetch('https://formspree.io/f/mgobogwo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json',
        },
        body: body.toString(),
      });
      if (!res.ok) throw new Error('Server error');
      toast({
        title: 'Message received',
        description: "Thank you for getting in touch. Lindsay will respond within a few working days.",
      });
      form.reset();
    } catch {
      toast({
        title: 'Something went wrong',
        description: "Please try again or email lindsay@engardewellbeing.co.uk directly.",
        variant: 'destructive',
      });
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <PageHero
        label="Contact"
        title="Get in touch"
        subtitle="Interested in working together? I'd be glad to hear from you."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-10 max-w-5xl">
          <div className="grid lg:grid-cols-5 gap-12 items-start">

            {/* Info panel */}
            <FadeIn className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-5">Contact details</p>
                  <div className="space-y-4">
                    <a
                      href="mailto:lindsay@engardewellbeing.co.uk"
                      data-testid="link-email"
                      className="flex items-center gap-3 text-sm text-foreground/80 hover:text-primary transition-colors"
                    >
                      <div className="w-8 h-8 rounded-md bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      lindsay@engardewellbeing.co.uk
                    </a>
                    <a
                      href="https://uk.linkedin.com/in/lindsay-bottoms-a88253b6"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="link-linkedin"
                      className="flex items-center gap-3 text-sm text-foreground/80 hover:text-primary transition-colors"
                    >
                      <div className="w-8 h-8 rounded-md bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Linkedin className="w-4 h-4" />
                      </div>
                      LinkedIn profile
                    </a>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center shrink-0">
                        <Globe className="w-4 h-4" />
                      </div>
                      UK-based, available for national and international work
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-7">
                  <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">I am available for</p>
                  <ul className="space-y-2.5">
                    {[
                      'Consultancy and research projects',
                      'Programme evaluation',
                      'Advisory and strategic roles',
                      'Workshops and speaking',
                      'Policy consultation',
                      'Knowledge exchange',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/75">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={0.1} className="lg:col-span-3">
              <div className="bg-card border border-border rounded-xl p-8 md:p-10">
                <h2 className="text-xl font-display font-semibold mb-7 text-foreground">Send a message</h2>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input data-testid="input-name" placeholder="Your name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="organisation"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Organisation <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
                            <FormControl>
                              <Input data-testid="input-organisation" placeholder="Your organisation" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email address</FormLabel>
                          <FormControl>
                            <Input data-testid="input-email" type="email" placeholder="you@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="enquiry_type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Type of enquiry</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-enquiry-type">
                                <SelectValue placeholder="Select an area" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {ENQUIRY_TYPES.map((type) => (
                                <SelectItem key={type} value={type}>
                                  {type}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea
                              data-testid="input-message"
                              placeholder="Please tell me a little about your project, organisation and what you are looking for..."
                              className="min-h-[130px] resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      data-testid="button-submit"
                      type="submit"
                      size="lg"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 font-medium rounded-md"
                    >
                      Send message
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      Lindsay aims to respond within a few working days.
                    </p>
                  </form>
                </Form>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
