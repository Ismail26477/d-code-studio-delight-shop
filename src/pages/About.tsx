import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Award, Users, Target, Leaf, ChefHat, Globe } from 'lucide-react';

const milestones = [
  { year: '1995', title: 'Founded', description: 'Started as a small family business in Mumbai' },
  { year: '2005', title: 'First Expansion', description: 'Expanded to 5 states across India' },
  { year: '2012', title: 'FSSAI Certified', description: 'Achieved food safety certification' },
  { year: '2018', title: 'National Presence', description: 'Products available in all states' },
  { year: '2024', title: 'Going Digital', description: 'Launched e-commerce platform' },
];

const values = [
  {
    icon: Leaf,
    title: 'Natural Ingredients',
    description: 'We source only the purest natural ingredients from trusted farmers and suppliers.',
  },
  {
    icon: Award,
    title: 'Quality First',
    description: 'Every product undergoes rigorous quality testing before reaching your home.',
  },
  {
    icon: ChefHat,
    title: 'Traditional Recipes',
    description: 'Our recipes have been passed down through generations, preserving authentic flavors.',
  },
  {
    icon: Globe,
    title: 'Sustainability',
    description: 'Committed to eco-friendly packaging and sustainable sourcing practices.',
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        </div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-6">
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              About New Royal Food Services
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              For over 25 years, we've been bringing authentic Indian flavors to households across the nation. Our journey started with a simple mission: to make quality packaged food accessible to everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 -mt-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-card p-8 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-primary">25+</p>
              <p className="text-muted-foreground mt-2">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-secondary">500+</p>
              <p className="text-muted-foreground mt-2">Products</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-primary">1M+</p>
              <p className="text-muted-foreground mt-2">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-secondary">28</p>
              <p className="text-muted-foreground mt-2">States Covered</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600"
                alt="Our Story"
                className="rounded-2xl shadow-card"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium uppercase tracking-wide text-sm">
                Our Journey
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-6">
                From a Small Kitchen to Your Home
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                What started as a small family operation in Mumbai in 1995 has grown into one of India's most trusted packaged food brands. Our founder, Mr. Ramesh Patel, began with a simple vision: to bring the authentic taste of traditional Indian recipes to every household.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Today, we operate state-of-the-art manufacturing facilities that combine traditional methods with modern technology to ensure every product meets our exacting standards of quality and taste.
              </p>
              <div className="flex items-center gap-4">
                <Users className="h-12 w-12 text-primary" />
                <div>
                  <p className="font-semibold text-lg">Family Owned</p>
                  <p className="text-sm text-muted-foreground">
                    Three generations of food excellence
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary font-medium uppercase tracking-wide text-sm">
              Milestones
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
              Our Journey Through Time
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20" />

              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className={`relative flex items-center gap-8 mb-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 border-4 border-background" />
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <span className="text-secondary font-bold text-xl">
                      {milestone.year}
                    </span>
                    <h3 className="font-display text-xl font-semibold mt-1">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary font-medium uppercase tracking-wide text-sm">
              What Drives Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-card text-center hover:shadow-hover transition-shadow"
              >
                <div className="w-16 h-16 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
