import ButtonSecondary from '@ui/ButtonSecondary';
import { ContactData } from '@data/contact';
import { useGlobalModal } from "@context/GlobalModalContext";
import { techIcons } from '@icons/techIcons';
import { useTranslations } from 'next-intl';

const ContactInfoCard: React.FC = () => {
  const { openModal } = useGlobalModal();
  const t = useTranslations('contact');
  const tCv = useTranslations('cv');
  const key = 'diploma';
  const Icon = techIcons[key];

  return (
    <div className="flex flex-col justify-center">
      <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4 leading-tight">
        {t('heading')}
      </h2>
      <h3 className="text-xl md:text-2xl font-semibold text-accent mb-6">
        {t('subheading')}
      </h3>
      <p className="text-text/70 mb-8 max-w-md">
        {t('paragraph')}
      </p>

      {/* Links Sociales */}
      <div className='flex items-center'>
        <div className="flex flex-col space-y-1 max-w-60">
          {ContactData.socialLinks.map((link) => {
            const IconComponent = link.Icon;

            return (
              <ButtonSecondary
                key={link.name}
                as="a"
                href={link.href}
                className="flex justify-start items-center gap-3"
              >
                {IconComponent && (
                  <IconComponent className="w-5 h-5 text-accent/80" />
                )}

                <span>{link.name}</span>
              </ButtonSecondary>
            )
          })}
          <ButtonSecondary
            as="button"
            onClick={() => openModal("cv")}
            className='flex gap-3'
          >
            <div className='text-tertiary'>
              {Icon && Icon}
            </div>
            {tCv('button')}
          </ButtonSecondary>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoCard;
