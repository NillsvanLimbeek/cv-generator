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
import DeleteModal from '~/components/modals/DeleteModal.vue';

interface CardConfig {
  cardComponent: Component;
  modalComponent: Component;
  deleteModalComponent?: Component;
}

export const CARDS_CONFIG: CardConfig[] = [
  {
    cardComponent: PersonalCard,
    modalComponent: AddPersonalInformationModal,
  },
  {
    cardComponent: CompaniesCard,
    modalComponent: AddCompanyModal,
    deleteModalComponent: DeleteModal,
  },
  {
    cardComponent: TechnologiesCard,
    modalComponent: AddTechnologyModal,
    deleteModalComponent: DeleteModal,
  },
  {
    cardComponent: MethodologiesCard,
    modalComponent: AddMethodologyModal,
    deleteModalComponent: DeleteModal,
  },
  {
    cardComponent: EducationCard,
    modalComponent: AddEducationModal,
    deleteModalComponent: DeleteModal,
  },
  {
    cardComponent: CertificationCard,
    modalComponent: AddCertificationModal,
    deleteModalComponent: DeleteModal,
  },
];
