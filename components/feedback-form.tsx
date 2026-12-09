"use client";

import * as React from "react";
import { CheckCircle2, MessageSquareText, Send } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const feedbackSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Укажите имя — минимум 2 символа")
    .max(60, "Имя слишком длинное"),
  contact: z
    .string()
    .trim()
    .min(3, "Укажите телефон, e-mail или ник в мессенджере")
    .max(120, "Контакт слишком длинный"),
  message: z
    .string()
    .trim()
    .min(10, "Опишите вопрос подробнее — минимум 10 символов")
    .max(1000, "Сообщение слишком длинное"),
});

type FeedbackValues = z.infer<typeof feedbackSchema>;
type FeedbackErrors = Partial<Record<keyof FeedbackValues, string>>;

const emptyValues: FeedbackValues = { name: "", contact: "", message: "" };

export function FeedbackForm() {
  const [values, setValues] = React.useState<FeedbackValues>(emptyValues);
  const [errors, setErrors] = React.useState<FeedbackErrors>({});
  const [submitted, setSubmitted] = React.useState(false);

  function handleChange(field: keyof FeedbackValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = feedbackSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors: FeedbackErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FeedbackValues;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      toast.error("Проверьте заполнение формы");
      return;
    }

    setErrors({});
    setValues(emptyValues);
    setSubmitted(true);
    toast.success("Спасибо! Заявка отправлена");
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] px-6 py-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15">
          <CheckCircle2 className="h-7 w-7 text-emerald-300" />
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-white">
          Спасибо! Ваша заявка отправлена
        </h3>
        <p className="max-w-md text-sm leading-relaxed text-white/60">
          Мы получили ваше сообщение и свяжемся с вами по указанному контакту,
          чтобы помочь подобрать продукт.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-2 rounded-xl"
          onClick={() => setSubmitted(false)}
        >
          Отправить ещё одну заявку
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left sm:p-8"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/12">
          <MessageSquareText className="h-5 w-5 text-emerald-300" />
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-white">
            Оставьте заявку
          </h3>
          <p className="text-sm text-white/55">
            Подберём продукт и ответим на вопросы
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="feedback-name" className="text-white/80">
            Имя
          </Label>
          <Input
            id="feedback-name"
            name="name"
            value={values.name}
            onChange={(event) => handleChange("name", event.target.value)}
            placeholder="Как к вам обращаться"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "feedback-name-error" : undefined}
            className={cn(
              "border-white/15 bg-white/[0.04] text-white placeholder:text-white/35",
              errors.name &&
                "border-destructive focus-visible:ring-destructive/40"
            )}
          />
          {errors.name && (
            <p id="feedback-name-error" className="text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="feedback-contact" className="text-white/80">
            Контакт
          </Label>
          <Input
            id="feedback-contact"
            name="contact"
            value={values.contact}
            onChange={(event) => handleChange("contact", event.target.value)}
            placeholder="Телефон, e-mail или мессенджер"
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={
              errors.contact ? "feedback-contact-error" : undefined
            }
            className={cn(
              "border-white/15 bg-white/[0.04] text-white placeholder:text-white/35",
              errors.contact &&
                "border-destructive focus-visible:ring-destructive/40"
            )}
          />
          {errors.contact && (
            <p id="feedback-contact-error" className="text-xs text-destructive">
              {errors.contact}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="feedback-message" className="text-white/80">
          Сообщение
        </Label>
        <Textarea
          id="feedback-message"
          name="message"
          value={values.message}
          onChange={(event) => handleChange("message", event.target.value)}
          placeholder="Какой продукт интересует и что важно учесть"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "feedback-message-error" : undefined
          }
          className={cn(
            "border-white/15 bg-white/[0.04] text-white placeholder:text-white/35",
            errors.message &&
              "border-destructive focus-visible:ring-destructive/40"
          )}
        />
        {errors.message && (
          <p id="feedback-message-error" className="text-xs text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        className="h-12 rounded-xl bg-primary px-7 text-primary-foreground hover:bg-primary/90"
      >
        Отправить заявку
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
