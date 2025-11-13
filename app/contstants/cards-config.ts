import type { Component } from 'vue';
import PersonalCard from '~/components/cards/PersonalCard.vue';
import TechnologiesCard from '~/components/cards/TechnologiesCard.vue';
import AddPersonalInformationModal from '~/components/modals/AddPersonalInformationModal.vue';
import AddTechnologyModal from '~/components/modals/AddTechnologyModal.vue';
import DeleteModal from '~/components/modals/DeleteModal.vue';

interface CardConfig {
  cardComponent: Component;
  modalComponent: Component;
  deleteModalComponent?: Component;
}

// export interface CardConfig {
//   cardComponent: Component;
//   modalComponent: Component;
//   events: {
//     [eventName: string]: (modal: any, payload?: any) => void;
//   };
// }

export const CARDS_CONFIG: CardConfig[] = [
  {
    cardComponent: PersonalCard,
    modalComponent: AddPersonalInformationModal,
  },
  // {
  //   cardComponent: CompaniesCard,
  //   modalComponent: AddCompanyModal,
  //   event: 'add-company',
  // },
  {
    cardComponent: TechnologiesCard,
    modalComponent: AddTechnologyModal,
    deleteModalComponent: DeleteModal,
  },
  // {
  //   cardComponent: MethodologiesCard,
  //   modalComponent: AddMethodologyModal,
  //   event: 'add-methodologies',
  // },
  // {
  //   cardComponent: EducationCard,
  //   modalComponent: AddEducationModal,
  //   event: 'add-education',
  // },
  // {
  //   cardComponent: CertificationCard,
  //   modalComponent: AddCertificationModal,
  //   event: 'add-certification',
  // },
];
