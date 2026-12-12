'use client';

import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import ButtonPrimary from '@ui/ButtonPrimary';
import FormField from '@ui/FormField';
import React, { useState, useRef } from 'react';
import toast from 'react-hot-toast';

const ContactForm: React.FC = () => {
  const t = useTranslations('contact');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const searchParams = useSearchParams();
  const sourcePlan = searchParams.get('plan') || 'general';
  const isPlanSpecific = sourcePlan !== 'general';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const data = Object.fromEntries(formData.entries());

    try {
      const dataWithPlan = { ...data, source_plan: sourcePlan };
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataWithPlan),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success(t('toast.success'), {
          duration: 6000
        });
        formRef.current.reset();
      } else {
        // El mensaje del servidor viene en español: se deja en consola y al visitante se le muestra el texto de su idioma.
        console.error('Error del servidor al enviar el mensaje:', result.message);
        toast.error(t('toast.error'));
      }
    } catch (error) {
      console.error('Error de red/servidor:', error);
      toast.error(t('toast.network'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='h-full flex flex-col justify-evenly'>
      <h4 className="text-2xl font-bold text-primary mb-8">
        {t('emailHeading')}
      </h4>

      {isPlanSpecific && (
        <div className="p-4 mb-6 rounded-lg bg-accent/20 border border-primary/50 text-text">
          <p className="font-semibold">
            {t('plan.title')} <span className="text-primary capitalize">{sourcePlan}</span>
          </p>
          <p className="text-sm text-text/80">
            {t('plan.hint')}
          </p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4" ref={formRef}>
        {isPlanSpecific && (<FormField label={t('form.name')} name="name" />)}
        <FormField label={t('form.email')} name="email" />
        <FormField
          label={t('form.subject')}
          name="subject"
          defaultValue={isPlanSpecific ? t('form.planSubject', { plan: sourcePlan }) : ''}
        />
        <FormField label={t('form.message')} name="message" isTextArea />

        <ButtonPrimary
          as='button'
          type='submit'
          disabled={isSubmitting}
        >
          {isSubmitting ? t('form.sending') : t('ctaLabel')}
        </ButtonPrimary>
      </form>
    </div>
  );
};

export default ContactForm;
