import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

interface HireMeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

const HireMeDialog = ({ open, onOpenChange }: HireMeDialogProps) => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [engagementType, setEngagementType] = useState("");
  const [workType, setWorkType] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const engagementOptions = [
    { value: "full-time", label: t("about.hireDialog.engagementOptions.fullTime") },
    { value: "part-time", label: t("about.hireDialog.engagementOptions.partTime") },
    { value: "freelance", label: t("about.hireDialog.engagementOptions.freelance") },
    { value: "contract", label: t("about.hireDialog.engagementOptions.contract") }
  ];

  const workTypeOptions = [
    { value: "frontend", label: t("about.hireDialog.workTypeOptions.frontend") },
    { value: "realtime", label: t("about.hireDialog.workTypeOptions.realtime") },
    { value: "dashboard", label: t("about.hireDialog.workTypeOptions.dashboard") },
    { value: "auth-payments", label: t("about.hireDialog.workTypeOptions.authPayments") },
    { value: "fullstack", label: t("about.hireDialog.workTypeOptions.fullstack") },
    { value: "other", label: t("about.hireDialog.workTypeOptions.other") }
  ];

  const resetForm = () => {
    setName("");
    setEmail("");
    setEngagementType("");
    setWorkType("");
    setMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !engagementType || !workType || !message.trim()) {
      toast.error(t("about.hireDialog.validationError"));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      toast.error(t("about.hireDialog.invalidEmail"));
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      toast.error(t("about.hireDialog.configError"));
      return;
    }

    const engagementLabel =
      engagementOptions.find((opt) => opt.value === engagementType)?.label || engagementType;
    const workLabel =
      workTypeOptions.find((opt) => opt.value === workType)?.label || workType;

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: "Portfolio Hire Me Form",
          subject: `Hire Inquiry: ${engagementLabel} - ${workLabel} (${name.trim()})`,
          name: name.trim(),
          email: email.trim(),
          replyto: email.trim(),
          employment_type: engagementLabel,
          work_scope: workLabel,
          message: message.trim()
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast.success(t("about.hireDialog.successMessage"));
        resetForm();
        onOpenChange(false);
      } else {
        toast.error(data.message || t("about.hireDialog.errorMessage"));
      }
    } catch {
      toast.error(t("about.hireDialog.errorMessage"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={isRtl ? "rtl" : "ltr"}
        className="sm:max-w-[520px] bg-card/95 backdrop-blur-md border-border/60 shadow-glow"
      >
        <DialogHeader className={isRtl ? "sm:text-right" : "sm:text-left"}>
          <DialogTitle className="text-2xl font-bold text-primary">
            {t("about.hireDialog.title")}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {t("about.hireDialog.description")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hire-name">{t("about.hireDialog.nameLabel")}</Label>
              <Input
                id="hire-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("about.hireDialog.namePlaceholder")}
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hire-email">{t("about.hireDialog.emailLabel")}</Label>
              <Input
                id="hire-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("about.hireDialog.emailPlaceholder")}
                disabled={isSubmitting}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{t("about.hireDialog.engagementLabel")}</Label>
              <Select
                dir={isRtl ? "rtl" : "ltr"}
                value={engagementType}
                onValueChange={setEngagementType}
                disabled={isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("about.hireDialog.engagementPlaceholder")} />
                </SelectTrigger>
                <SelectContent>
                  {engagementOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>{t("about.hireDialog.workTypeLabel")}</Label>
              <Select
                dir={isRtl ? "rtl" : "ltr"}
                value={workType}
                onValueChange={setWorkType}
                disabled={isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("about.hireDialog.workTypePlaceholder")} />
                </SelectTrigger>
                <SelectContent>
                  {workTypeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hire-message">{t("about.hireDialog.messageLabel")}</Label>
            <Textarea
              id="hire-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t("about.hireDialog.messagePlaceholder")}
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              {t("about.hireDialog.cancel")}
            </Button>
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t("about.hireDialog.sending")}
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  {t("about.hireDialog.submit")}
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default HireMeDialog;
