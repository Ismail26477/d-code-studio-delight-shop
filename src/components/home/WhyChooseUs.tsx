import { motion } from 'framer-motion';
import { Leaf, Award, Truck, HeartHandshake, ShieldCheck, Clock } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Natural Ingredients',
    description: 'We use only the finest natural ingredients without artificial preservatives',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Every product undergoes strict quality checks before packaging',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Quick and reliable delivery to your doorstep across India',
  },
  {
    icon: HeartHandshake,
    title: 'Customer First',
    description: '100% satisfaction guarantee with easy returns and refunds',
  },
  {
    icon: ShieldCheck,
    title: 'FSSAI Certified',
    description: 'All products are certified for food safety standards',
  },
  {
    icon: Clock,
    title: 'Fresh Always',
    description: 'Freshly prepared and packed with extended shelf life',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-secondary font-medium uppercase tracking-wide text-sm">
            Our Promise
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
            Why Choose New Royal?
          </h2>
          <p className="text-primary-foreground/80 mt-3 max-w-2xl mx-auto">
            For over 25 years, we've been committed to bringing authentic flavors to Indian households
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-primary-foreground/15 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-4">
                <feature.icon className="h-7 w-7 text-secondary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">
                {feature.title}
              </h3>
              <p className="text-primary-foreground/70">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
