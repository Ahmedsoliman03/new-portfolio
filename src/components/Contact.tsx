import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin, Linkedin, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: Mail,
      label: t("contact.email"),
      value: "ahmedmohamedali20003@gmail.com",
      link: "mailto:ahmedmohamedali20003@gmail.com"
    },
    {
      icon: Phone,
      label: t("contact.phone"),
      value: "+201159133110",
      link: "tel:+201159133110"
    },
    {
      icon: MapPin,
      label: t("contact.location"),
      value: t("contact.locationValue"),
      link: null
    },
    {
      icon: Linkedin,
      label: t("contact.linkedin"),
      value: t("contact.linkedinConnect"),
      link: "https://linkedin.com/in/ahmed-mohamed-5b319b277"
    }
  ];

  return (
    <section id="contact" className="pt-10 pb-12 md:pt-12 md:pb-14 px-4 relative" ref={ref}>
      <div className="md:container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-primary bg-clip-text text-transparent">
            {t("contact.title")}
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {contactInfo.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card
                className={`p-5 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group hover:shadow-glow ${
                  item.link ? "cursor-pointer" : ""
                }`}
                onClick={() =>
                  item.link &&
                  window.open(item.link, item.link.startsWith("http") ? "_blank" : "_self")
                }
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors shrink-0">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 text-[15px] min-w-0">
                    <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                    <p className="font-medium text-foreground truncate">{item.value}</p>
                  </div>
                  {item.link && (
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Button
            size="lg"
            className="bg-primary hover:opacity-90 transition-opacity text-lg px-8 py-6 shadow-glow"
            asChild
          >
            <a href="mailto:ahmedmohamedali20003@gmail.com">
              <Mail className="mr-2 h-5 w-5" />
              {t("contact.sendEmail")}
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
