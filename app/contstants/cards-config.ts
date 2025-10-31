import type { Component } from 'vue';

import CertificationCard from '~/components/cards/CertificationCard.vue';
import CompaniesCard from '~/components/cards/CompaniesCard.vue';
import EducationCard from '~/components/cards/EducationCard.vue';
import MethodologiesCard from '~/components/cards/MethodologiesCard.vue';
import PersonalCard from '~/components/cards/PersonalCard.vue';
import TechnologiesCard from '~/components/cards/TechnologiesCard.vue';
import AddCertificationModal from '~/components/modals/AddCertificationModal.vue';
import AddCompanyModal from '~/components/modals/AddCompanyModal.vue';
import AddEducationModal from '~/components/modals/AddEducationModal.vue';
import AddMethodologyModal from '~/components/modals/AddMethodologyModal.vue';
import AddPersonalInformationModal from '~/components/modals/AddPersonalInformationModal.vue';
import AddTechnologyModal from '~/components/modals/AddTechnologyModal.vue';

export interface CardConfig {
  cardComponent: Component;
  modalComponent: Component;
  event: string;
}

export const CARDS_CONFIG: CardConfig[] = [
  {
    cardComponent: PersonalCard,
    modalComponent: AddPersonalInformationModal,
    event: 'add-personal-information',
  },
  {
    cardComponent: CompaniesCard,
    modalComponent: AddCompanyModal,
    event: 'add-company',
  },
  {
    cardComponent: TechnologiesCard,
    modalComponent: AddTechnologyModal,
    event: 'add-technology',
  },
  {
    cardComponent: MethodologiesCard,
    modalComponent: AddMethodologyModal,
    event: 'add-methodologies',
  },
  {
    cardComponent: EducationCard,
    modalComponent: AddEducationModal,
    event: 'add-education',
  },
  {
    cardComponent: CertificationCard,
    modalComponent: AddCertificationModal,
    event: 'add-certification',
  },
];
