import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Briefcase, Code2, Download, Radio, ShieldCheck, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import HireMeDialog from "@/components/HireMeDialog";

const About = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isHireOpen, setIsHireOpen] = useState(false);

  const features = [
    {
      icon: Code2,
      title: t("about.features.cleanCode.title"),
      description: t("about.features.cleanCode.description")
    },
    {
      icon: Radio,
      title: t("about.features.realtime.title"),
      description: t("about.features.realtime.description")
    },
    {
      icon: ShieldCheck,
      title: t("about.features.authPayments.title"),
      description: t("about.features.authPayments.description")
    },
    {
      icon: Zap,
      title: t("about.features.performance.title"),
      description: t("about.features.performance.description")
    }
  ];

  return (
    <section id="about" className="py-10 md:py-12 px-4 relative" ref={ref}>
      <div className="md:container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            {t("about.title")}
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 md:mb-10"
        >
          <Card className="p-5 sm:p-8 bg-card/50 backdrop-blur-sm border-border/50 shadow-card">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("about.paragraph")}
            </p>

            <div className="mt-8 pt-6 border-t border-border/40 flex flex-wrap items-center gap-4">
              {/* <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow transition-all duration-300"
                onClick={() => setIsHireOpen(true)}
              >
                <Briefcase className="h-4 w-4" />
                {t("about.hireMe")}
              </Button> */}

              <Button
                size="lg"
                variant="outline"
                className="border-primary/40 hover:border-primary transition-all duration-300"
                asChild
              >
                <a
                  href="/Ahmed_Mohamed_Resume.pdf"
                  download="Ahmed_Mohamed_Resume.pdf"
                >
                  <Download className="h-4 w-4" />
                  {t("about.downloadCv")}
                </a>
              </Button>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group hover:shadow-glow h-full">
                <feature.icon className="h-12 w-12 mb-4 text-primary group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* <HireMeDialog open={isHireOpen} onOpenChange={setIsHireOpen} /> */}
    </section>
  );
};

export default About;
